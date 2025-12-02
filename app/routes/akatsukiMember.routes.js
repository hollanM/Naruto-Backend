module.exports = app => {
  const akatsukiMember = require("../controllers/akatsukiMember.controller.js");
  var router = require("express").Router();

  // Create a new AkatsukiMember
  router.post("/", akatsukiMember.create);
  // Retrieve all AkatsukiMembers
  router.get("/", akatsukiMember.findAll);
  // Retrieve a single AkatsukiMember with id
  router.get("/:id", akatsukiMember.findOne);
  // Update an AkatsukiMember with id
  router.put("/:id", akatsukiMember.update);
  // Delete an AkatsukiMember with id
  router.delete("/:id", akatsukiMember.delete);
  // Delete all AkatsukiMembers
  router.delete("/", akatsukiMember.deleteAll);

  app.use('/naruto-simple/akatsukiMembers', router);
};
