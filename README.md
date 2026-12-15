# City Life

A web app made with Node + Express + Mongo + React (hooks). Allows users to sign up/login and find, create, and save events.

**Link** (Deployed through Render): https://city-life-qub1.onrender.com/

**Author:** Deepika Arulselvan

**Class Link**: https://johnguerra.co/classes/webDevelopment_online_fall_2026/index.html

**Project Objective:** Iterate over a Node + Express + Mongo + React full stack application incorporating concepts of desing, accessibility and usability. 

**Usability Report:** https://docs.google.com/document/d/1Y8bMkeOdTTU3MU7M0maYQxyMpYMYkl-8I07uK_zhJHs/edit?usp=sharing

## Instructions for using web app

- The Events page can be accessed without logging in, users can filter and look through events 
- Signup/login is required to create or star/save events (you can use a fake email)
- On the Events page, users can scroll through events and filter through them by theme and/or date
- Users can create new events, star events, and/or delete events
- Users can only delete events they themseleves have created 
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

Saved page (with no events saved):
![Saved page without events](/screenshots/final_no_events_saved_page.png)

Saved page (with saved events):
![Saved page with events](/screenshots/final_saved_page.png)

Create a new event pop-up:
![Create a new event pop-up](/screenshots/final_create_event_popup.png)

Deleting an event GIF:

![Deleting an event](/screenshots/delete_event.gif)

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

## Changes from Project 3

**Colors:**
- Orignially had colors that lacked contrast 
- Changed some colors so that there was more contrast, making the web app more accessible 

**Text Font:**
- Changed the fonts to make the web app look more interesting 
- Chose fonts from Google Fonts
- Chose the fonts Chango and Dongle since they look good together

**Pagination:**
- Originally had all events in one page so user would have to endlessly scroll through events
- Added pagination so each page has a maximum of 10 events 
- Use arrows to go between pages rather than having to scroll

**Access without Login:**
- Originally users would have to login in order to access everything
- Now, users can view the Events page without having to log in (Users not logged in cannot access the Saved page)
- Users are able to look and filter through events
- Users would have to login in order to save and create new events 

**Event Deletion:**
- Originally, any user could delete any events
- Now, users can only delete events that they themselves have created
- The trash can icon will only appear for events created by that user
- Originally, events were deleted immediately after the trash can icon was clicked
- Now, there is a pop-up that appears to make sure the user actually wants to delete the event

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
