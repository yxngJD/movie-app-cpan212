# Movie App — CPAN 212 Final Project

This is my final project for Modern Web Technologies.  
It includes an Express backend, MongoDB (Mongoose), Pug templates, validation, authentication, and a full REST API.

##  How to Install
1. Clone the repo:
   git clone https://github.com/yxngJD/movie-app-cpan212

2. Install dependencies:
   npm install

3. Create a `.env` file (copy from `.env.example`) and add your MongoDB URI:
   MONGO_URI=your_mongo_uri_here
   PORT=3000
   SESSION_SECRET=your_secret_here

4. Start the server:
   npm start

## Features
- Express server + Pug templates
- MongoDB connection using Mongoose
- REST API (GET, POST, PUT, DELETE)
- Movie model (name, description, year, genres, rating)
- Add / Edit / Delete movie pages
- Login + Register with validation
- Authorization (only logged-in users can add/edit/delete)
- Thunder Client / Postman tested

## Demo
See the Demo.mp4 video in the submission package.

## Folder Structure
- routes/
- models/
- views/
- middleware/
- validation/
- public/
- app.js

