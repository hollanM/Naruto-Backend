const db = require("../models");
const Character = db.characters;
const Op = db.Sequelize.Op;

// Create and Save a new Character
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({ 
      message: "Name can not be empty!" 
    });
    return;
  }

  const character = {
    name: req.body.name,
    sex: req.body.sex,
    health: req.body.health,
    rank: req.body.rank,
    clan_id: req.body.clan_id,
    village_id: req.body.village_id,
    team_id: req.body.team_id
  };

  Character.create(character)
    .then(data => 
      res.send(data))
    .catch(err => 
      res.status(500).send({ 
        message: err.message || "Error creating Character." }));
};

// Retrieve all Characters
exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.like]: `%${name}%` } } : null;

  Character.findAll({
    where: condition,
    include: [
      { model: db.clans, as: "clan", attributes: ["id", "name"] },
      { model: db.villages, as: "village", attributes: ["id", "name"] },
      { model: db.teams, as: "team", attributes: ["id", "name"] }
    ]
  })
    .then(data => 
      res.send(data))
      .catch(err => 
        res.status(500).send({ 
          message: err.message || "Error retrieving Characters." 
        }));
};

// Find one Character by id
exports.findOne = (req, res) => {
  const id = req.params.id;

  Character.findByPk(id)
    .then(data => {
      if (data) 
        res.send(data);
      else res.status(404).send({ 
        message: `Character with id=${id} not found.` 
      });
    })
    .catch(err => 
      res.status(500).send({ 
        message: "Error retrieving Character with id=" + id 
      }));
};

// Update Character
exports.update = (req, res) => {
  const id = req.params.id;

  Character.update(req.body, 
    { where: { id: id } })
    .then(num => {
      if (num == 1) 
        res.send({ 
      message: "Character updated successfully." 
    });
      else 
      {
        res.send({ 
      message: `Cannot update Character with id=${id}.` });
        }
    })
    .catch(err => 
      res.status(500).send({ 
        message: "Error updating Character with id=" + id 
      }));
};

// Delete Character
exports.delete = (req, res) => {
  const id = req.params.id;

  Character.destroy({ 
    where: { id: id } 
  })
    .then(num => {
      if (num == 1) {
        res.send({ 
          message: "Character deleted successfully!" 
        });
      }
      else res.send({ 
        message: `Cannot delete Character with id=${id}.` 
      });
    })
    .catch(err => res.status(500).send({ message: "Could not delete Character with id=" + id }));
};

// Delete all Characters
exports.deleteAll = (req, res) => {
  Character.destroy({ 
    where: {}, 
    truncate: false 
  })
    .then(nums => 
      res.send({ message: `${nums} Characters deleted successfully!` }))
    .catch(err => 
      res.status(500).send({ 
        message: err.message || "Error deleting all Characters." 
      }));
};
