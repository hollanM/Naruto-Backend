module.exports = app => {
  const character = require("../controllers/character.controller.js");
  var router = require("express").Router();

  // Create a new Character
  router.post("/", character.create);
  // Retrieve all Characters
  router.get("/", character.findAll);
  // Retrieve a single Character with id
  router.get("/:id", character.findOne);
  // Update a Character with id
  router.put("/:id", character.update);
  // Delete a Character with id
  router.delete("/:id", character.delete);
  // Delete all Characters
  router.delete("/", character.deleteAll);

  app.use('/naruto-simple/characters', router);
};
