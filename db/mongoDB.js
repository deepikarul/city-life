import { MongoClient } from "mongodb"

function mongoDB() {
    const data = {}
    const URI = process.env.MONGODB_URI || "mongodb://localhost:27017";

    const connect = () => {
        const client = new MongoClient(URI);
        const events = client.db("CityLife").collection("Events");

        return { client, events };
    };

    data.getEvents = async (query ={}) => {
        const { client, events } = connect();

        try {
            const data = await events.find(query).toArray();
            console.log("Fetched events from MongoDB", data);
            return data;
        } catch (err) {
            console.error("Error in fetching events from MongoDB", err);
            throw err;
        } finally {
            await client.close();
        }
    }

    return data;
}

export default mongoDB();
