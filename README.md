
# Assignment Tracker

## Student Information
- Name: Iqra Noor
- Course: INFR3120 - Web Scripting & Programming
- Assignment: Assignment 3
- University: Ontario Tech University

## Project Description
Assignment Tracker is a web application that helps students
keep track of their assignments, courses, deadlines and
completion status.

## Features
- Add new assignments.
- View all assignments.
- Edit existing assignments.
- Delete assignments with a confirmation message.
- Responsive website design.

## Technologies Used
- Node.js
- Express.js
- EJS
- MongoDB Atlas
- Mongoose
- Bootstrap 5
- Font Awesome
- dotenv

## How to Run the Application
1. Install Node.js.
2. Run npm install to install the dependencies.
3. Create a .env file in the main project folder.
4. Add your MongoDB connection string using MONGODB_URI.
5. Run npm start.
6. Open http://localhost:3000 in your browser,
   or use the port configured for the application.

## Database
The application uses MongoDB Atlas to store assignment
information. The database connection string is stored
in the .env file, which is excluded using .gitignore.

## References
- INFR3120 in-class CRUD project (CRUD Part-1).
- INFR3120 CRUD lecture materials.
- Bootstrap: https://getbootstrap.com/
- Font Awesome: https://fontawesome.com/
- MongoDB: https://www.mongodb.com/
- Mongoose: https://mongoosejs.com/

## Code Acknowledgments
The application is based on the professor's in-class
CRUD project, adapted into an Assignment Tracker.

The homepage and navigation also reference my previous Assignment 2 implementation.

## Live Website
https://assignment3-tracker.onrender.com
## Bonus Assignment - Authentication

The Assignment Tracker was extended to support Google and GitHub
authentication using Passport.js.

### Features
- Login with Google
- Login with GitHub
- Logout
- Public access to view assignments
- Authentication required to add, edit and delete assignments
- Separate MongoDB database for the bonus assignment

### References
- INFR3120 Week 11 - Complete CRUD & Authentication lecture
- Professor-provided login.ejs
- https://www.passportjs.org/packages/passport-google-oauth20/
- https://www.passportjs.org/packages/passport-github2/
- https://www.passportjs.org/concepts/authentication/logout/

