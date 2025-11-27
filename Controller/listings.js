const Listing=require("../models/listing");


module.exports.index=async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
}
// -----------------------------------------------

module.exports.randerNewForm=(req, res) => {
  // console.log(req.user);
  res.render("listings/new");

}
// ------------------------------------------
module.exports.showListing=async (req, res) => {
  const listing = await Listing.findById(req.params.id).
  populate({
    path:"reviews",
    populate:{
      path:"author",
    }
  }).populate("owner");
  if(!listing){
     req.flash("error","Listing you requested for does not exist!");
    return res.redirect("/listings");
  }
  console.log(listing);
  
  res.render("listings/show", { listing });
}
// ------------------
module.exports.createListing = async (req, res) => {
  const newListing = new Listing(req.body.listing);

  if (req.file) {  // ✅ only if file is uploaded
    newListing.image = {
      url: req.file.path,
      filename: req.file.filename,
    };
  }

  newListing.owner = req.user._id;
  await newListing.save();

  req.flash("success", "New Listing is created!");
  res.redirect("/listings");
};


// ----------------edit
module.exports.editListing=async (req, res) => {
  const listing = await Listing.findById(req.params.id);
  if(!listing){
     req.flash("error","Listing you requested for does not exist!");
    return res.redirect("/listings");
  }
  res.render("listings/edit.ejs", { listing });
}

// -------update
module.exports.updateListing=async (req, res) => {
   
 const listing= await Listing.findByIdAndUpdate(req.params.id, { ...req.body.listing });
 if(typeof req.file!=="undefined"){
   let url=req.file.path;
  let filename=req.file.filename;
  listing.image={url,filename}
  await listing.save();
 }
   req.flash("success","Listing Updated!");
  res.redirect(`/listings/${req.params.id}`);
}

// -----delete---
module.exports.deleteListing=async (req, res) => {
  await Listing.findByIdAndDelete(req.params.id);
   req.flash("success","Listing Deleted!");
  res.redirect("/listings");
}