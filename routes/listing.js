const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn, isOwner,validateListing}=require("../middleware.js");
// ------controller import------
const listingController=require("../Controller/listings.js");

const multer = require("multer");
const {storage}=require("../cloudConfig.js"); 
// Setup multer
const upload = multer({storage});
// ✅ Validation middleware
// let validateListing = (req, res, next) => {
//   const { error } = listingSchema.validate(req.body);
//   if (error) {
//     const errmsg = error.details.map(el => el.message).join(",");
//     throw new ExpressError(400, errmsg);
//   } else {
//     next();
//   }
// };

// ------------------------ Listings Routes ------------------------

// //1. Index route
// router.get("/", wrapAsync(listingController.index));

//router.rout(1)---------- 1 and 4 
router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing)
  );



// 2.New listing form
router.get("/new",isLoggedIn, wrapAsync(listingController.randerNewForm));


// //3. Show single listing
// router.get("/:id", wrapAsync(listingController.showListing));

// //4. Create listing
// router.post("/",isLoggedIn, validateListing, wrapAsync(listingController.createListing));

// -------router.rout(2)----3,6,7-----and new ko hmesa upper hi rkhenge bcz treat like the new route of id----------------------------
router.route("/:id")
.get( wrapAsync(listingController.showListing))
.patch(isLoggedIn,isOwner, upload.single('listing[image]'), validateListing, wrapAsync(listingController.updateListing))
.delete(isLoggedIn,isOwner,wrapAsync(listingController.deleteListing))



//5. Edit form
router.get("/:id/edit",isLoggedIn,isOwner, wrapAsync(listingController.editListing));

// //6. Update listing
// router.patch("/:id",isLoggedIn,isOwner, validateListing, wrapAsync(listingController.updateListing));

// //7. Delete listing
// router.delete("/:id",isLoggedIn,isOwner,wrapAsync(listingController.deleteListing));

module.exports = router;
