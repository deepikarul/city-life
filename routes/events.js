import express from "express"
import mongoDB from "../db/mongoDB.js"

const eventsRouter = express.Router();

eventsRouter.get("/events", async (req, res) => {
    console.log("Recieved request for /api/events");

    try {
        const events = await mongoDB.getEvents();
        res.json({
            events,
        });
    } catch (error) {
        console.error("Error fetching events:", error);
        res.status(500).json({ error: "Internal Server Error"});
    }
});

export default eventsRouter;