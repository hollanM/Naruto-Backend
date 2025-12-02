require("dotenv").config();

const express = require("express");
const cors = require("cors");
const app = express();
var corsOptions = {
  origin: "http://localhost:8081"
};
app.use(cors(corsOptions));
// parse requests of content-type - application/json
app.use(express.json());
// parse requests of content-type - application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: true }));
// set up database 
const db = require("./app/models");
// for not to recreate each time database but add new things
 db.sequelize.sync();
// for devel to recreate each time database 
//db.sequelize.sync({ force: true }).then(() => {
//   console.log("Drop and re-sync db.");
//});
// simple route
app.get("/", (req, res) => {
  res.json({ message: "Welcome to bezkoder application." });
});
require("./app/routes/tutorial.routes")(app);
require("./app/routes/lesson.routes")(app);

// Naruto routes
require("./app/routes/character.routes")(app);
require("./app/routes/clan.routes")(app);
require("./app/routes/village.routes")(app);
require("./app/routes/team.routes")(app);
require("./app/routes/jutsu.routes")(app);
require("./app/routes/chakraNature.routes")(app);
require("./app/routes/mission.routes")(app);
require("./app/routes/tailedBeast.routes")(app);
require("./app/routes/jinchuriki.routes")(app);
require("./app/routes/summon.routes")(app);
require("./app/routes/akatsuki.routes")(app);
require("./app/routes/akatsukiMember.routes")(app);
// set port, listen for requests
const PORT = process.env.PORT || 8080;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}.`);
});