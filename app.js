if(process.env.NODE_ENV!="production"){
     require('dotenv').config();
}

console.log(process.env.SECRET)

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override");
const flash=require("connect-flash");

const Listing = require("./models/listing.js");         // Mongoose model
const sampleListings = require("./init/data.js");       // Sample data
// ---------------express session---------------
const session = require("express-session");
// USER KE LIYE USE ----
const passport=require("passport");
const   LocalStrategy=require("passport-local");
const User=require("./models/user.js");
// for file saving---
const multer  = require('multer')
const upload = multer({ dest: "uploads/" });


const sessionOptions = {
  secret: "mysupersecretcode",
  resave: false,
  saveUninitialized: true,
  cookie: {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    maxAge: 7 * 24 * 60 * 60 * 1000,
    httpOnly: true
  }
};

app.use(session(sessionOptions));
app.use(flash());

// ----user ----
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
 
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
// ---craete the fake user------
// app.get("/demouser",async(req,res)=>{
//   let fakeUser=new User({
//     email:"student@gmail.com",
//     username:"delta-student"
//   })
//   let registeredUser=await User.register(fakeUser,"hellow");
//   res.send(registeredUser);
// })

// ------flash middleware----
app.use((req,res,next)=>{
  res.locals.success=req.flash("success");
  res.locals.error=req.flash("error"); 
  res.locals.currUser=req.user
  next();
})


const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlist";

const ejsMate=require("ejs-mate");
const { nextTick, send } = require("process");
// -----------------ERROR HANDLING-----
const wrapAsync=require("./utils/wrapAsync.js");
const ExpressError=require("./utils/ExpressError.js");

const {listingSchema,reviewSchema }= require("./schema.js");
const Review = require("./models/reviews.js");


// ------------------------ Middleware ------------------------
app.use(methodOverride("_method"));
app.use(express.urlencoded({ extended: true }));

app.use(express.static(path.join(__dirname,"/public")))
const listings=require("./models/reviews.js"); 

// Set EJS as template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// use ejs-locals for all ejs templates:
app.engine("ejs", ejsMate); // ✅ set ejs-mate as engine

// ------------------------ Database ------------------------
async function main() {
  await mongoose.connect(MONGO_URL);
  console.log("Db is connected ✅");
}
main().catch(err => console.log(err));


//----------------------- validtion listings  and reviews--check------------------------------------------


// ------------------------ Routes ------------------------

// Test route to insert sample listings
app.get("/testlisting", async (req, res) => {
  await Listing.deleteMany({});
  await Listing.insertMany(sampleListings);
  console.log("Sample data was saved ✅");
  res.send("Sample data inserted successfully");
});

// Root route
app.get("/", (req, res) => {
  res.send("I am a root");
});



// ------------------------ 1 , Listings Routes ......2, REVIEWS------------------------
//------------------->>>>>> all in route containsw>>listing.js------->>>>>>>>>

const listingRouter = require("./routes/listing.js");
app.use("/listings", listingRouter);

const reviewsRouter = require("./routes/review.js");
app.use("/listings/:id/review", reviewsRouter);

// // in app.js

// const reviewRoutes = require('./routes/review.js');
// app.use("/listings/:id/reviews", reviewRoutes);
// const reviewRoutes = require("./routes/review.js"); 
// app.use("/listings/:id/reviews", reviewRoutes);


const userRouter = require("./routes/user.js");
app.use("/", userRouter); 


// -------------------------Route delete reviews------------------------------------------
   



// ------------error handler-----------------
// Catch-all route (no match found) 
app.use((req, res, next) => {
  next(new ExpressError(404, "Page not found!"));
});

// Error handling middleware
app.use((err, req, res, next) => {
  const { statuscode = 500, message = "Something went wrong!" } = err;
  // res.status(statuscode).send(message);
  res.status(statuscode).render("error.ejs",{message})
});
// ------------------------ Start Server ------------------------
app.listen(3000, () => { 
  console.log("Server is listening on port 3000");
});
