const db = require("../models");
const Akatsuki = db.akatsuki;
const Op = db.Sequelize.Op;

// Create and Save a new Akatsuki record
exports.create = (req, res) => {
  if (!req.body.founder) {
    res.status(400).send({ message: "Founder cannot be empty!" });
    return;
  }

  const akatsuki = {
    founder: req.body.founder,
    goal: req.body.goal,
  };

  Akatsuki.create(akatsuki)
    .then(data => 
      res.send(data))
    .catch(err => 
      res.status(500).send({ 
        message: err.message || "Error creating Akatsuki." 
      }));
};

// Retrieve all Akatsuki
exports.findAll = (req, res) => {
  const founder = req.query.founder;
  const condition = founder ? { founder: { [Op.like]: `%${founder}%` } } : null;

  Akatsuki.findAll({ where: condition })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({ 
      message: err.message || "Error retrieving Akatsuki." 
    }));
};

// Find one Akatsuki by id
exports.findOne = (req, res) => {
  Akatsuki.findByPk(req.params.id, {
    include: [
      {
        model: db.characters,
        as: "members",
        through: { attributes: ["status"] },
        include: [{ model: db.villages, as: "village" }]
      }
    ]
  })
  .then(data => data ? res.send(data) : res.status(404).send({ message: "Akatsuki not found." }))
  .catch(err => res.status(500).send({ message: "Error retrieving Akatsuki with id=" + req.params.id }));
};


// Update Akatsuki
exports.update = (req, res) => {
  Akatsuki.update(req.body, { where: { id: req.params.id } })
    .then(num => num == 1 ? res.send({ 
      message: "Akatsuki updated." 
    }) : res.send({ 
      message: "Akatsuki not found or body empty." 
    }))
    .catch(err => 
      res.status(500).send({ 
      message: "Error updating Akatsuki with id=" + req.params.id 
    }));
};

// Delete Akatsuki
exports.delete = (req, res) => {
  Akatsuki.destroy({ where: { id: req.params.id } })
    .then(num => num == 1 ? res.send({ 
      message: "Akatsuki deleted." 
    }) : res.send({ 
      message: "Akatsuki not found." 
    }))
    .catch(err => 
      res.status(500).send({ 
      message: "Error deleting Akatsuki with id=" + req.params.id 
    }));
};

// Delete all Akatsuki
exports.deleteAll = (req, res) => {
  Akatsuki.destroy({ where: {}, truncate: false })
    .then(nums => 
      res.send({ 
        message: `${nums} Akatsuki deleted.` 
      }))
    .catch(err => 
      res.status(500).send({ 
        message: err.message 
      }));
};


//add member to akatsuki
exports.setMembers = async (req, res) => {
  try {
    const akatsuki = await Akatsuki.findByPk(req.params.id);
    if (!akatsuki) return res.status(404).send({ message: "Akatsuki not found" });

    await akatsuki.setMembers(req.body.characterIds);
    const updated = await Akatsuki.findByPk(req.params.id, {
      include: [{ model: db.characters, as: "members" }]
    });
    res.send(updated);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error setting Akatsuki members" });
  }
};


exports.addMember = async (req, res) => {
  const akatsuki = await Akatsuki.findByPk(req.params.id);
  if (!akatsuki) return res.status(404).send({ message: "Akatsuki not found" });

  await akatsuki.addMember(req.body.characterId);
  const updated = await Akatsuki.findByPk(req.params.id, {
    include: [{ model: db.characters, as: "members" }]
  });
  res.send(updated);
};

exports.removeMember = async (req, res) => {
  const akatsuki = await Akatsuki.findByPk(req.params.id);
  if (!akatsuki) return res.status(404).send({ message: "Akatsuki not found" });

  await akatsuki.removeMember(req.params.characterId);
  const updated = await Akatsuki.findByPk(req.params.id, {
    include: [{ model: db.characters, as: "members" }]
  });
  res.send(updated);
};


