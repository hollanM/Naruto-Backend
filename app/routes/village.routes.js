module.exports = app => {
  const village = require("../controllers/village.controller.js");
  var router = require("express").Router();

  // Create a new Village
  router.post("/", village.create);
  // Retrieve all Villages
  router.get("/", village.findAll);
  // Retrieve a single Village with id
  router.get("/:id", village.findOne);
  // Update a Village with id
  router.put("/:id", village.update);
  // Delete a Village with id
  router.delete("/:id", village.delete);
  // Delete all Villages
  router.delete("/", village.deleteAll);

  app.use('/naruto-simple/villages', router);
};
