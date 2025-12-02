const db = require("../models");
const Jutsu = db.jutsu;
const Op = db.Sequelize.Op;

// Create Jutsu
exports.create = async (req, res) => {
  if (!req.body.name) {
    return res.status(400).send({ message: "Content can not be empty! Jutsu name is required." });
  }

  try {
    const jutsu = await Jutsu.create({
      name: req.body.name,
      type: req.body.type,
      description: req.body.description,
      chakraNature_id: req.body.chakraNature_id
    });

    if (req.body.characterIds) {
      await jutsu.setUsers(req.body.characterIds);
    }

    const fullJutsu = await Jutsu.findByPk(jutsu.id, {
      include: [
        { model: db.chakraNatures, as: "chakraNature" },
        { model: db.characters, as: "users" }
      ]
    });

    res.send(fullJutsu);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error creating jutsu" });
  }
};


// Retrieve all Jutsu
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = name ? { name: { [Op.like]: `%${name}%` } } : null;

  Jutsu.findAll({ where: condition, 
    include: [
      { model: db.chakraNatures, as: "chakraNature" }
    ]

  })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Some error occurred while retrieving Jutsu."
    }));
};

// Find a single Jutsu with id
exports.findOne = (req, res) => {
  const id = req.params.id;
  Jutsu.findByPk(id, {
    include: [
      { model: db.chakraNatures, as: "chakraNature" },
      { model: db.characters, as: "users" }
    ]
  })
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Jutsu with id=${id}.` });
    })
    .catch(err => res.status(500).send({
      message: "Error retrieving Jutsu with id=" + id
    }));
};

// Update a Jutsu by the id
exports.update = async (req, res) => {
  const id = req.params.id;
  try {
    const [num] = await Jutsu.update(req.body, { where: { id } });

    if (num === 1) {
      const jutsu = await Jutsu.findByPk(id);
      if (req.body.characterIds) {
        await jutsu.setUsers(req.body.characterIds);
      }
      const updated = await Jutsu.findByPk(id, {
        include: [
          { model: db.chakraNatures, as: "chakraNature" },
          { model: db.characters, as: "users" }
        ]
      });
      res.send(updated);
    } else {
      res.status(404).send({ message: `Cannot update Jutsu with id=${id}.` });
    }
  } catch (err) {
    res.status(500).send({ message: err.message || "Error updating jutsu" });
  }
};


// Delete a Jutsu with the specified id
exports.delete = (req, res) => {
  const id = req.params.id;
  Jutsu.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ 
        message: "Jutsu was deleted successfully!" 
      });
      else res.send({ 
        message: `Cannot delete Jutsu with id=${id}. Maybe not found!` 
      });
    })
    .catch(err => 
      res.status(500).send({
      message: "Could not delete Jutsu with id=" + id
    }));
};

// Delete all Jutsu
exports.deleteAll = (req, res) => {
  Jutsu.destroy({ where: {}, truncate: false })
    .then(nums => 
      res.send({ 
        message: `${nums} Jutsu were deleted successfully!` }))
    .catch(err => 
      res.status(500).send({
      message: err.message || "Some error occurred while removing all Jutsu."
    }));
};


exports.addCharacter = async (req, res) => {
  try {
    const jutsu = await Jutsu.findByPk(req.params.jutsuId);
    if (!jutsu) return res.status(404).send({ message: "Jutsu not found" });

    await jutsu.addUser(req.body.characterId);
    const updated = await Jutsu.findByPk(req.params.jutsuId, {
      include: [{ model: db.characters, as: "users" }]
    });
    res.send(updated);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error adding character to jutsu" });
  }
};


exports.removeCharacter = async (req, res) => {
  try {
    const jutsu = await Jutsu.findByPk(req.params.jutsuId);
    if (!jutsu) return res.status(404).send({ message: "Jutsu not found" });

    await jutsu.removeUser(req.body.characterId);
    const updated = await Jutsu.findByPk(req.params.jutsuId, {
      include: [{ model: db.characters, as: "users" }]
    });
    res.send(updated);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error removing character from jutsu" });
  }
};


exports.editCharacters = async (req, res) => {
  try {
    const jutsu = await Jutsu.findByPk(req.params.jutsuId);
    if (!jutsu) return res.status(404).send({ message: "Jutsu not found" });

    await jutsu.setUsers(req.body.characterIds);
    const updated = await Jutsu.findByPk(req.params.jutsuId, {
      include: [{ model: db.characters, as: "users" }]
    });
    res.send(updated);
  } catch (err) {
    res.status(500).send({ message: err.message || "Error setting characters for jutsu" });
  }
};
