module.exports = app => {
  const tailedBeast = require("../controllers/tailedBeast.controller.js");
  var router = require("express").Router();

  // Create a new TailedBeast
  router.post("/", tailedBeast.create);
  // Retrieve all TailedBeasts
  router.get("/", tailedBeast.findAll);
  // Retrieve a single TailedBeast with id
  router.get("/:id", tailedBeast.findOne);
  // Update a TailedBeast with id
  router.put("/:id", tailedBeast.update);
  // Delete a TailedBeast with id
  router.delete("/:id", tailedBeast.delete);
  // Delete all TailedBeasts
  router.delete("/", tailedBeast.deleteAll);

  app.use('/naruto-simple/tailedBeasts', router);
};
