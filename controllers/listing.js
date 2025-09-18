const Listing = require("../models/listing.js");
const axios = require("axios");

module.exports.index = async (req, res) => {
  console.log("GET req ", req.url);
  const allListings = await Listing.find();
  res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm = (req, res) => {
  console.log("GET req ", req.url);
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req, res) => {
  console.log("GET req ", req.url);
  const id = req.params.id;
  const listing = await Listing.findById(id)
    .populate({ path: "reviews", populate: { path: "author" } })
    .populate("owner");
  console.log(listing);
  if (!listing) {
    req.flash("error", "Listing you resquested for does not exists");
    return res.redirect("/listings");
  }
  // Build address query
  const address = `${listing.location}, ${listing.country}`;

  // Get coordinates from OpenStreetMap (Nominatim API)
  let coordinates = [20, 77]; // default India center
  try {
    const response = await axios.get(
      "https://nominatim.openstreetmap.org/search",
      {
        params: {
          q: address,
          format: "json",
          limit: 1,
        },
        headers: { "User-Agent": "wanderlust-app" }, // required by OSM
      }
    );

    if (response.data && response.data.length > 0) {
      const place = response.data[0];
      coordinates = [parseFloat(place.lat), parseFloat(place.lon)];
    }
  } catch (err) {
    console.error("Geocoding failed:", err.message);
  }
  res.render("listings/show.ejs", { listing, coordinates });
};

module.exports.createListing = async (req, res, next) => {
  console.log("POST req ", req.url);
  //after using joi i schema.js for validation

  // if (!req.body.listing) {
  //   throw new ExpressError(400, "Send valid data for listings");
  // }
  let url = req.file.path;
  let filename = req.file.filename;
  let newListing = new Listing({
    title: req.body.title,
    description: req.body.description,
    price: req.body.price,
    location: req.body.location,
    country: req.body.country,
    // image: req.body.image,
  });

  //need to write all conditions if we dont use joi npm package
  // if (!newListing.title) {
  //   throw new ExpressError(400, "Title is missing");
  // }
  // if (!newListing.description) {
  //   throw new ExpressError(400, "Description is missing");
  // }
  // if (!newListing.location) {
  //   throw new ExpressError(400, "Location is missing");
  // }
  newListing.image = { url, filename };
  newListing.owner = req.user._id;
  await newListing.save();
  console.log("new listing saved");
  req.flash("success", "New Listing Created");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req, res) => {
  console.log("GET req ", req.url);
  const id = req.params.id;
  let listing = await Listing.findById(id);
  console.log(listing);
  if (!listing) {
    req.flash("error", "Listing you resquested for does not exists");
    return res.redirect("/listings");
  }
  let originalImageUrl = listing.image.url;
  originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");
  res.render("listings/edit.ejs", { listing, originalImageUrl });
};

module.exports.updateListing = async (req, res) => {
  console.log("PUT req ", req.url);
  let { id } = req.params;
  let newListing = await Listing.findByIdAndUpdate(id, req.body, {
    new: true,
    runValidators: true,
  });
  if (typeof req.file !== "undefined") {
    let url = req.file.path;
    let filename = req.file.filename;
    newListing.image = { url, filename };
  }
  await newListing.save();
  // console.log(newListing);
  req.flash("success", "Listing updated");
  res.redirect(`/listings/${id}`);
};

module.exports.destroyListings = async (req, res) => {
  console.log("DELETE req ", req.url);
  let id = req.params.id;
  await Listing.findByIdAndDelete(id);
  req.flash("delete", "Listing deleted successfully");
  res.redirect("/listings");
  // .then((result) => {
  //   console.log(result);
  //   res.redirect("/listings");
  // })
  // .catch((err) => {
  //   console.log(err);
  // });
};
