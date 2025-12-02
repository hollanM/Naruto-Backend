module.exports = app => {
  const mission = require("../controllers/mission.controller.js");
  var router = require("express").Router();

  // Create a new Mission
  router.post("/", mission.create);
  // Retrieve all Missions
  router.get("/", mission.findAll);
  // Retrieve a single Mission with id
  router.get("/:id", mission.findOne);
  // Update a Mission with id
  router.put("/:id", mission.update);
  // Delete a Mission with id
  router.delete("/:id", mission.delete);
  // Delete all Missions
  router.delete("/", mission.deleteAll);

  // Retrieve missions commissioned by a specific village
  router.get("/commissioned/:villageId", mission.findAllByCommissionedVillage);

  // Retrieve a mission with its commissioned village/team/participants
  router.get("/commissioned/mission/:id", mission.findOneCommissionedVillage);

  // Add/remove participants (join table)
  router.post("/:missionId/participants", mission.addParticipant);
  router.post("/:missionId/participants/remove", mission.removeParticipant);

  app.use('/naruto-simple/missions', router);
};
