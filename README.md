## Live Demo
You can check out the live version of the project here:  
👉 [Wanderlust on Render](https://delta-project-1-rroz.onrender.com)


🌍 **Wanderlust**
A full-stack web application for exploring and sharing unique travel accommodations. Users can browse listings, create their own, leave reviews, and explore locations on an interactive map.


📖 **About the Project**

Wanderlust is designed for travelers and hosts:

-For travelers: Browse listings, see details, check reviews, and explore locations on a map.

-For hosts: Add new listings with images, edit or delete them, and manage reviews.

-For everyone: Enjoy a clean, responsive UI powered by Bootstrap.


✨ **Key Features:**

-User authentication (signup, login, logout) with Passport.js

-Authorization (only owners can edit/delete their listings)

-Flash messages for success, errors, and feedback

-Add, edit, and delete reviews on listings

-Image uploads stored in Cloudinary

-Location maps and coordinates via OpenStreetMap + Nominatim API

-Fully responsive design


🛠️ **Technologies Used**

-Backend: Node.js, Express.js

-Frontend: EJS (Embedded JavaScript Templates), Bootstrap 5, custom CSS

-Database: MongoDB with Mongoose ODM

-Authentication: Passport.js (session-based, not JWT)

-Image Hosting: Cloudinary

-Maps/Geocoding: Leaflet.js + OpenStreetMap + Nominatim API

-Utilities: Method-override, Connect-flash, Express-session, Joi validation


🔒 **Security Considerations**

-Passwords are hashed & salted via passport-local-mongoose

-Middleware ensures only logged-in users can create/review listings

-Owners can only edit/delete their own listings

-Input validation with Joi & Mongoose schema rules

-XSS prevention via EJS escaping and sanitization


📌 **Future Improvements**

-Add CSRF protection with csurf middleware

-Implement rate limiting for login attempts

-Deploy to Render/Heroku with MongoDB Atlas

-Add advanced search and filters for listings


✨ Wanderlust — Explore, share, and review amazing stays around the world 🌎
