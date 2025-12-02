module.exports = app => {
  const akatsuki = require("../controllers/akatsuki.controller.js");
  var router = require("express").Router();
  // Create a new Akatsuki
  router.post("/", akatsuki.create);
  // Retrieve all Akatsuki
  router.get("/", akatsuki.findAll);
  // Retrieve a single Akatsuki with id
  router.get("/:id", akatsuki.findOne);
  // Update an Akatsuki with id
  router.put("/:id", akatsuki.update);
  // Delete an Akatsuki with id
  router.delete("/:id", akatsuki.delete);
  // Delete all Akatsuki
  router.delete("/", akatsuki.deleteAll);

  //for akatsuki member join
  router.put("/:id/members", akatsuki.setMembers);
  router.post("/:id/members", akatsuki.addMember);
  router.delete("/:id/members/:characterId", akatsuki.removeMember);

 app.use('/naruto-simple/akatsukis', router);
};
