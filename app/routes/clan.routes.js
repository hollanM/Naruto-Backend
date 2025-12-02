module.exports = app => {
  const clan = require("../controllers/clan.controller.js");
  var router = require("express").Router();

  // Create a new Clan
  router.post("/", clan.create);
  // Retrieve all Clans
  router.get("/", clan.findAll);
  // Retrieve a single Clan with id
  router.get("/:id", clan.findOne);
  // Update a Clan with id
  router.put("/:id", clan.update);
  // Delete a Clan with id
  router.delete("/:id", clan.delete);
  // Delete all Clans
  router.delete("/", clan.deleteAll);

  app.use('/naruto-simple/clans', router);
};
