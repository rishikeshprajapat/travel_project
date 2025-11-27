const Listing = require("../models/listing.js"); 
const Review = require("../models/reviews.js");
// ------// -----------------POST review
module.exports.createReview=async (req, res) => {
  const { id } = req.params; // ✅ Correct destructuring
  console.log("Listing ID:", id);
  
  const listing = await Listing.findById(id);
  if (!listing) throw new ExpressError(404, "Listing not found!");

  const newReview = new Review(req.body.review);
  newReview.author=req.user._id;
  console.log(newReview);
  
  listing.reviews.push(newReview);
  await newReview.save();
  await listing.save();
   req.flash("success","New Review created!");
  console.log("✅ NEW REVIEW SAVED");
  res.redirect(`/listings/${listing._id}`);
}


// ---------delete review -----------------------------
module.exports.deleteReview=async (req, res) => {
  const { id, reviewId } = req.params;
  await Listing.findByIdAndUpdate(id, { $pull: { reviews: reviewId } });
  await Review.findByIdAndDelete(reviewId);
   req.flash("success","Review Deleted!");
  console.log("🗑️ Review deleted successfully!");
  //res.redirect(`/listings/${listing._id}`);
res.redirect(`/listings/${id}`);
}