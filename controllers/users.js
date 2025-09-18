const User = require("../models/user.js");

module.exports.renderSignupForm = (req, res) => {
  console.log("Get req: ", req.url);
  res.render("users/signup.ejs");
};

module.exports.signup = async (req, res) => {
  try {
    console.log("Post req: ", req.url);
    let { username, email, password } = req.body;
    const newUser = new User({ email, username });
    let registerUser = await User.register(newUser, password);
    console.log(registerUser);
    //login automatically after signup
    req.login(registerUser, (err) => {
      if (err) {
        return next(err);
      }
      req.flash("success", "Welcome to Wanderlust!!");
      res.redirect("/listings");
    });
  } catch (err) {
    req.flash("error", err.message);
    res.redirect("/signup");
  }
};

module.exports.renderLoginForm = (req, res) => {
  console.log("Get req: ", req.url);
  res.render("users/login.ejs");
};

module.exports.login = async (req, res) => {
  console.log("POST req: ", req.url);
  req.flash("success", "Welcomeback to wanderlust");
  let redirectUrl = res.locals.redirectUrl || "/listings";
  res.redirect(redirectUrl);
};

module.exports.logout = (req, res, next) => {
  req.logout((err) => {
    if (err) {
      next(err);
    }
    req.flash("success", "Successfully logged out");
    res.redirect("/listings");
  });
};
