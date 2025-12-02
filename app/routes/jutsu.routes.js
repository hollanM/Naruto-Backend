module.exports = app => {
  const jutsu = require("../controllers/jutsu.controller.js");
  var router = require("express").Router();

  // Create a new Jutsu
  router.post("/", jutsu.create);
  // Retrieve all Jutsu
  router.get("/", jutsu.findAll);
  // Retrieve a single Jutsu with id
  router.get("/:id", jutsu.findOne);
  // Update a Jutsu with id
  router.put("/:id", jutsu.update);
  // Delete a Jutsu with id
  router.delete("/:id", jutsu.delete);
  // Delete all Jutsu
  router.delete("/", jutsu.deleteAll);

  router.post("/:jutsuId/characters", jutsu.addCharacter);
  
  router.post("/:jutsuId/characters/remove", jutsu.removeCharacter);

  router.put("/:jutsuId/characters", jutsu.editCharacters);


  app.use('/naruto-simple/jutsus', router);
};
