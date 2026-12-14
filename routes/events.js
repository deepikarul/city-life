import express from "express";
import mongoDB from "../db/mongoDB.js";
import { isAuthenticated } from "../middleware/auth.js";
import {
  EVENT_FIELDS,
  sanitizeEventFields,
  validateEvent,
} from "../utils/eventValidation.js";

const eventsRouter = express.Router();

const invalid = (res, errors) =>
  res
    .status(400)
    .json({ error: "Please check the event details.", fields: errors });

eventsRouter.get("/", async (req, res) => {
  /** Public: guests see every event, none marked as saved. */
  const events = await mongoDB.getEvents(req.user?.id);
  res.json({ events });
});

eventsRouter.post("/", isAuthenticated, async (req, res) => {
  const fields = sanitizeEventFields(req.body);
  const errors = validateEvent(fields);
  if (Object.keys(errors).length > 0) {
    return invalid(res, errors);
  }

  const event = await mongoDB.createEvent(fields);
  res.status(201).json({ event });
});

eventsRouter.patch("/:id", isAuthenticated, async (req, res) => {
  const existing = await mongoDB.findEvent(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: "Event not found." });
  }

  const { saved } = req.body ?? {};
  if (saved !== undefined && typeof saved !== "boolean") {
    return res.status(400).json({ error: "`saved` must be true or false." });
  }

  const fields = sanitizeEventFields(req.body);
  if (Object.keys(fields).length > 0) {
    const current = Object.fromEntries(
      EVENT_FIELDS.map((field) => [field, existing[field]]),
    );
    const errors = validateEvent({ ...current, ...fields });
    if (Object.keys(errors).length > 0) {
      return invalid(res, errors);
    }
  }

  const event = await mongoDB.updateEvent(req.params.id, {
    fields,
    saved,
    userId: req.user.id,
  });
  if (!event) {
    return res.status(404).json({ error: "Event not found." });
  }
  res.json({ event });
});

eventsRouter.delete("/:id", isAuthenticated, async (req, res) => {
  const deleted = await mongoDB.deleteEvent(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: "Event not found." });
  }
  res.status(204).end();
});

export default eventsRouter;
