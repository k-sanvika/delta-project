const express = require("express");
const wrapAsync = require("../utils/wrapAsync.js");
const router = express.Router();
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const listingController = require("../controllers/listing.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });
//no need of this
// const Review = require("../models/review.js");
// const { listingSchema } = require("../schema.js");
// const { reviewSchema } = require("../schema.js");
// const ExpressError = require("../utils/ExpressError.js");
// const Listing = require("../models/listing.js");

router.route("/").get(wrapAsync(listingController.index)).post(
  isLoggedIn,
  upload.single("image"),
  validateListing,

  wrapAsync(listingController.createListing)
);

router.get("/new", isLoggedIn, listingController.renderNewForm);
router.route("/:id").get(wrapAsync(listingController.showListing)).put(
  isLoggedIn,
  isOwner,
  upload.single("image"),
  validateListing,

  wrapAsync(listingController.updateListing)
);

//UPDATE
router.get(
  "/:id/edit",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.renderEditForm)
);

//DELETE
router.delete(
  "/:id/delete",
  isLoggedIn,
  isOwner,
  wrapAsync(listingController.destroyListings)
);

module.exports = router;

//CREATE : cleaner promise -based version for middleware
// app.post("/listings", (req, res,next) => {
//   console.log("POST req ", req.url);
//   console.log(req.body);
//   let newListing = new Listing({
//     title: req.body.title,
//     description: req.body.description,
//     price: req.body.price,
//     location: req.body.location,
//     country: req.body.country,
//     image: req.body.image,
//   });
//   newListing
//     .save()
//     .then(() => {
//       console.log("new listing saved");
//       res.redirect("/listings");
//     })
//     .catch((err) => {
//       console.log(err);
//       next(err); // forward error to error-handling middleware
//     });
// });

//CREATE : (apna college used this before wrapAsync) cleaner async/await-based version for middleware
// app.post("/listings", async (req, res, next) => {
//   try {
//     console.log("POST req ", req.url);
//     console.log(req.body);

//     let newListing = new Listing({
//       title: req.body.title,
//       description: req.body.description,
//       price: req.body.price,
//       location: req.body.location,
//       country: req.body.country,
//       image: req.body.image,
//     });

//     await newListing.save();
//     console.log("new listing saved");
//     res.redirect("/listings");
//   } catch (err) {
//     console.error("Error saving listing:", err);
//     next(err); // important for error middleware
//   }
// });

//CREATE: using wrapAsync

// READ: show route for specific listings
