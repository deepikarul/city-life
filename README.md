# City Life

A web app made with Node + Express + Mongo + React (hooks). Allows users to sign up/login and find, create, and save events.

**Link** (Deployed through Render): https://city-life-qub1.onrender.com/

**Author:** Deepika Arulselvan

**Class Link**: https://johnguerra.co/classes/webDevelopment_online_fall_2026/index.html

**Project Objective:** Implement a full-stack application using Node, Express, Mongo, React with hooks. Does not use axios, Mongoose, or CORS.

## Instructions for using web app

- Signup/login (you can use a fake email)
- On the events page, you can scroll through events and filter through them by theme and/or date
- You can create new events, star events, and/delete events
- By clicking on the star icon on an event, you are saving the event
- By clicking on the trash can icon, you are deleting the event
- You can see all the events you have saved on the saved page

## Screenshots + GIFs of the UI

Sign up page:
![Sign up Page](/screenshots/final_signup_page.png)

Login/Welcome page:
![Login Page](/screenshots/final_welcome_page.png)

Events page:
![Events Page](/screenshots/final_events_page.png)

Filtering events GIF:
![Filtering events](/screenshots/filtering_events.gif)

Saving events GIF:
![Saving events](/screenshots/saving_events.gif)

Creating an event GIF:

![Creating an event](/screenshots/creating_event.gif)

## Instructions to build

Required: Node.js and MongoDB

```bash
git clone https://github.com/deepikarul/city-life.git
```

```bash
cd city-life
```

```bash
npm install
```

create an `.env` file with these variables

```text
MONGODB_URI="your-database-connection-string"
MONGODB_NAME="CityLife"
SESSION_SECRET="your-session-secret"
```

Then you can run

```bash
npm run seed
```

open two separate terminals:

1. Run backend in `city-life` directory

```bash
npm start
```

2. Run frontend in `city-life\frontend`

```bash
npm run dev
```

## Deployment

This was deployed publicly using Render

- Environment variables: `MONGODB_DB`, `MONGODB_URI`, `NODE_ENV`, `SESSION_SECRET`

- Build command: `npm install && npm install --prefix frontend --include=dev && npm run build --prefix frontend`

- Start command: `npm run start`

## Gen AI use

Used Claude Code to generate data records

> As a JSON format, can you provide 1000 rows of data. Each row should contain: ‘event_id’, ‘event_name’, ‘start_date’, ‘end_date’, ‘theme’, ‘start_time’, ‘end_time’ and ‘saved’
> ‘event_id’ as data type number, should be unique
> ‘event_name’ as data type string, event names can be random, examples: ‘Paint & Sip’, ‘Rock Climbing’, ‘Bowling’, ‘Craft Night’
> ‘start_date’ as data type date, MM/DD/YYYY format
> ‘end_date’ as data type date and should be the same or after ‘start_date’, MM/DD/YYYY format
> ‘theme’ as data type string, theme is the theme of the event. No more than 10-15 themes. Examples: ‘arts & crafts’, ‘sports/outdoor activity’, ‘social event’, ‘indoor activity’
> ‘start_time’ as data type time, 12-hour time format
> ‘end_time’ as data type time, should be after ‘start_time’, 12-hour time format
> ‘saved’ as data type boolean every record data should be false
