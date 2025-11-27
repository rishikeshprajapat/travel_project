const express = require("express");
const router = express.Router({ mergeParams: true }); // ✅ keep mergeParams
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
   
// const { listingSchema, reviewSchema } = require("../schema.js");
const Listing = require("../models/listing.js"); // ✅ You forgot to import Listing
const Review = require("../models/reviews.js");
//const {validateReview}=require("./middleware.js");
const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");

const methodOverride = require("method-override");

const reviewController=require("../Controller/reviews.js")

//----------------------- validation middleware --------------------------
// let validateReview = (req, res, next) => {
//   const { error } = reviewSchema.validate(req.body);
//   if (error) {
//     const errmsg = error.details.map(el => el.message).join(',');
//     throw new ExpressError(400, errmsg);
//   } else {
//     next();
//   }
// };

// ------------------------ REVIEWS ROUTES ------------------------

// POST review
router.post("/",isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

// DELETE review
router.delete("/:reviewId",isLoggedIn,isReviewAuthor, wrapAsync(reviewController.deleteReview));


module.exports = router;
 