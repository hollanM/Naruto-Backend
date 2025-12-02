module.exports = app => {
  const chakraNature = require("../controllers/chakraNature.controller.js");
  var router = require("express").Router();

  // Create a new ChakraNature
  router.post("/", chakraNature.create);
  // Retrieve all ChakraNatures
  router.get("/", chakraNature.findAll);
  // Retrieve a single ChakraNature with id
  router.get("/:id", chakraNature.findOne);
  // Update a ChakraNature with id
  router.put("/:id", chakraNature.update);
  // Delete a ChakraNature with id
  router.delete("/:id", chakraNature.delete);
  // Delete all ChakraNatures
  router.delete("/", chakraNature.deleteAll);

  app.use('/naruto-simple/chakraNatures', router);
};
