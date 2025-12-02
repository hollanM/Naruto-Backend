module.exports = app => {
  const jinchuriki = require("../controllers/jinchuriki.controller.js");
  var router = require("express").Router();

  // Create a new Jinchuriki
  router.post("/", jinchuriki.create);
  // Retrieve all Jinchuriki
  router.get("/", jinchuriki.findAll);
  // Retrieve a single Jinchuriki with id
  router.get("/:id", jinchuriki.findOne);
  // Update a Jinchuriki with id
  router.put("/:id", jinchuriki.update);
  // Delete a Jinchuriki with id
  router.delete("/:id", jinchuriki.delete);
  // Delete all Jinchuriki
  router.delete("/", jinchuriki.deleteAll);

  app.use('/naruto-simple/jinchurikis', router);
};
