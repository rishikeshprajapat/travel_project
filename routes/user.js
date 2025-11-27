// ==================== User Authentication Routes ====================
const express = require("express");
const router = express.Router();
const User=require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const passport=require("passport");
const{saveRedirectUrl}=require("../middleware.js")

const userController=require("../Controller/users.js")

// -------------------- SIGNUP ROUTES --------------------

// //1. GET - Show the signup form to the user
// router.get("/signup", userController.randerSignUpForm);
// // ----------------------------------------------------------
// //2. POST - Handle new user registration form submission
// router.post("/signup", wrapAsync(userController.signup));
// ----------------------------router.route ofsignup ----and use 1,2 and 
router.route("/signup")
.get(userController.randerSignUpForm)
.post(wrapAsync(userController.signup));
// -------------------- LOGIN ROUTES --------------------

//3. GET - Show the login form to the user
// router.get("/login", userController.randerLogInForm);
// ------------------------------------------------------------
//4. POST - Authenticate user credentials and log them in
// router.post(
//   "/login",
//   saveRedirectUrl, // Middleware to save the original URL before login
//   passport.authenticate("local", {
//     failureRedirect: "/login", // Redirect to login page if authentication fails
//     failureFlash: true,        // Enable flash messages for login errors
//   }),
//   userController.login // Controller function to handle successful login
// );

// -------------------------router.route of login ----and use 3 and -------------------
router.route("/login")
.get(userController.randerLogInForm)
.post(
  saveRedirectUrl, // Middleware to save the original URL before login
  passport.authenticate("local", {
    failureRedirect: "/login", // Redirect to login page if authentication fails
    failureFlash: true,        // Enable flash messages for login errors
  }),
  userController.login // Controller function to handle successful login
);

// -------------------- LOGOUT ROUTE --------------------

// GET - Log the user out and redirect to a safe page
router.get("/logout", userController.logOut);


// Export the router to be used in app.js or main server file
module.exports = router;