import { MongoClient, ObjectId } from "mongodb";

const OBJECT_ID_PATTERN = /^[0-9a-fA-F]{24}$/;

const toObjectId = (id) =>
  typeof id === "string" && OBJECT_ID_PATTERN.test(id)
    ? new ObjectId(id)
    : null;

function mongoDB() {
  const data = {};
  const URI = process.env.MONGODB_URI || "mongodb://localhost:27017";
  const DB_NAME = process.env.MONGODB_DB || "CityLife";

  const client = new MongoClient(URI, { serverSelectionTimeoutMS: 5000 });
  const db = client.db(DB_NAME);
  const events = db.collection("Events");
  const users = db.collection("Users");

  const forUser = (event, userId) => {
    const { saved_by: savedBy, created_by: createdBy, ...rest } = event;
    return {
      ...rest,
      saved: (savedBy ?? []).includes(userId),
      mine: Boolean(userId) && createdBy === userId,
    };
  };

  /** EVENTS */

  // READ
  data.getEvents = async (userId, query = {}) => {
    const found = await events.find(query).toArray();
    return found.map((event) => forUser(event, userId));
  };

  data.findEvent = async (id) => {
    const _id = toObjectId(id);
    return _id ? events.findOne({ _id }) : null;
  };

  // CREATE
  data.createEvent = async (fields, userId) => {
    const { insertedId } = await events.insertOne({
      ...fields,
      created_by: userId,
    });
    return { _id: insertedId, ...fields, saved: false, mine: true };
  };

  // UPDATE
  data.updateEvent = async (id, { fields = {}, saved, userId } = {}) => {
    const _id = toObjectId(id);
    if (!_id) {
      return null;
    }

    const update = {};
    if (Object.keys(fields).length > 0) {
      update.$set = fields;
    }
    if (saved === true) {
      update.$addToSet = { saved_by: userId };
    } else if (saved === false) {
      update.$pull = { saved_by: userId };
    }

    const updated =
      Object.keys(update).length > 0
        ? await events.findOneAndUpdate({ _id }, update, {
            returnDocument: "after",
          })
        : await events.findOne({ _id });
    return updated ? forUser(updated, userId) : null;
  };

  // DELETE
  data.deleteEvent = async (id) => {
    const _id = toObjectId(id);
    if (!_id) {
      return false;
    }
    const { deletedCount } = await events.deleteOne({ _id });
    return deletedCount === 1;
  };

  // Only fills an empty collection, so it can never overwrite real data.
  data.seedEvents = async (docs) => {
    if ((await events.estimatedDocumentCount()) > 0) {
      return 0;
    }
    const { insertedCount } = await events.insertMany(docs);
    return insertedCount;
  };

  /** USERS */

  let indexesReady;

  data.ensureIndexes = () => {
    indexesReady ??= users
      .createIndex({ email: 1 }, { unique: true }, {})
      .catch((error) => {
        indexesReady = undefined;
        throw error;
      });
    return indexesReady;
  };

  const toUser = ({ _id, email }) => ({ id: _id.toString(), email });

  data.createUser = async ({ email, passwordHash }) => {
    await data.ensureIndexes();
    const { insertedId } = await users.insertOne({
      email,
      passwordHash,
      created_at: new Date(),
    });
    return { id: insertedId.toString(), email };
  };

  data.findUserByEmail = async (email) => {
    const user = await users.findOne({ email });
    return user ? { ...toUser(user), passwordHash: user.passwordHash } : null;
  };

  data.findUserById = async (id) => {
    const _id = toObjectId(id);
    const user = _id ? await users.findOne({ _id }) : null;
    return user ? toUser(user) : null;
  };

  data.close = () => client.close();

  return data;
}

export default mongoDB();
