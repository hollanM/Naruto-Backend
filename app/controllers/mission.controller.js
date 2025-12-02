const db = require("../models");
const Mission = db.missions;
const Op = db.Sequelize.Op;

// Create and Save a new Mission
exports.create = async (req, res) => {
  if (!req.body.name) {
    return res.status(400).send({ message: "Content can not be empty!" });
  }

  try {
    const mission = await Mission.create({
      name: req.body.name,
      rank: req.body.rank,
      status: req.body.status,
      commissionedVillage: req.body.commissionedVillage,
      team_id: req.body.team_id,
      objective: req.body.objective,
      client: req.body.client
    });

    if (req.body.participantIds) {
      await mission.setParticipants(req.body.participantIds);
    }

    const fullMission = await Mission.findByPk(mission.id, {
      include: [
        { model: db.teams, as: "team" },
        { model: db.villages, as: "commissionedBy" },
        { model: db.characters, as: "participants" }
      ]
    });

    res.send(fullMission);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error creating mission" });
  }
};

// Retrieve Missions
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.like]: `%${name}%` } } : null;

  Mission.findAll({
    where: condition,
    include: [
      { model: db.teams, as: "team" },
      { model: db.villages, as: "commissionedBy" },
      { model: db.characters, as: "participants" }
    ]
  })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Find a Mission with associations
exports.findOne = (req, res) => {
  Mission.findByPk(req.params.id, {
    include: [
      { model: db.teams, as: "team" },
      { model: db.villages, as: "commissionedBy" },
      { model: db.characters, as: "participants" }
    ]
  })
    .then(data => {
      if (!data) return res.status(404).send({ message: "Mission not found" });
      res.send(data);
    })
    .catch(err => res.status(500).send({ message: err.message }));
};


exports.update = async (req, res) => {
  const id = req.params.id;
  try {
    const [num] = await Mission.update(req.body, { where: { id } });

    if (num === 1) {
      const mission = await Mission.findByPk(id);
      if (req.body.participantIds) {
        await mission.setParticipants(req.body.participantIds);
      }
      const updated = await Mission.findByPk(id, {
        include: [
          { model: db.teams, as: "team" },
          { model: db.villages, as: "commissionedBy" },
          { model: db.characters, as: "participants" }
        ]
      });
      res.send(updated);
    } else {
      res.status(404).send({ message: `Cannot update Mission with id=${id}.` });
    }
  } catch (err) {
    res.status(500).send({ message: err.message || "Error updating mission" });
  }
};



exports.delete = (req, res) => {
  const id = req.params.id;
  Mission.destroy({ where: { id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Mission was deleted successfully!" });
      } else {
        res.send({ message: `Cannot delete Mission with id=${id}.` });
      }
    })
    .catch(err => res.status(500).send({ message: err.message }));
};


exports.deleteAll = (req, res) => {
  Mission.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Missions were deleted successfully!` }))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Find one mission with joins
exports.findOneCommissionedVillage = (req, res) => {
  Mission.findByPk(req.params.id, {
    include: [
      { model: db.characters, as: "participants" },
      { model: db.teams, as: "team" },
      { model: db.villages, as: "commissionedBy" }
    ]
  })
    .then(data => {
      if (!data) return res.status(404).send({ message: "Mission not found" });
      res.send(data);
    })
    .catch(err => res.status(500).send({ message: err.message }));
};

// Find all missions by commissioned village
exports.findAllByCommissionedVillage = (req, res) => {
  Mission.findAll({
    where: { commissionedVillage: req.params.villageId },
    include: [
      { model: db.teams, as: "team" },
      { model: db.characters, as: "participants" },
      { model: db.villages, as: "commissionedBy" }
    ]
  })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ message: err.message }));
};

// Add participant to a mission
exports.addParticipant = async (req, res) => {
  try {
    const mission = await Mission.findByPk(req.params.missionId);
    if (!mission) return res.status(404).send({ message: "Mission not found" });

    await mission.addParticipant(req.body.characterId);
    const updated = await Mission.findByPk(req.params.missionId, {
      include: [
        { model: db.characters, as: "participants" },
        { model: db.teams, as: "team" },
        { model: db.villages, as: "commissionedBy" }
      ]
    });
    res.send(updated);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error adding participant" });
  }
};

// Remove participant from a mission
exports.removeParticipant = async (req, res) => {
  try {
    const mission = await Mission.findByPk(req.params.missionId);
    if (!mission) return res.status(404).send({ message: "Mission not found" });

    await mission.removeParticipant(req.body.characterId);
    const updated = await Mission.findByPk(req.params.missionId, {
      include: [
        { model: db.characters, as: "participants" },
        { model: db.teams, as: "team" },
        { model: db.villages, as: "commissionedBy" }
      ]
    });
    res.send(updated);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error removing participant" });
  }
};
