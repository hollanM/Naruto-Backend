module.exports = app => {
  const summon = require("../controllers/summon.controller.js");
  var router = require("express").Router();

  // Create a new Summon
  router.post("/", summon.create);
  // Retrieve all Summons
  router.get("/", summon.findAll);
  // Retrieve a single Summon with id
  router.get("/:id", summon.findOne);
  // Update a Summon with id
  router.put("/:id", summon.update);
  // Delete a Summon with id
  router.delete("/:id", summon.delete);
  // Delete all Summons
  router.delete("/", summon.deleteAll);

  app.use('/naruto-simple/summons', router);
};
