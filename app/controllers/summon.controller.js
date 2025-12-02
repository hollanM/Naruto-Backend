const db = require("../models");
const Summon = db.summons;
const Op = db.Sequelize.Op;

// Create Summon
exports.create = (req, res) => {
  if (!req.body.name || !req.body.character_id) {
    res.status(400).send({
      message: "Content can not be empty! Name and Character ID are required."
    });
    return;
  }

  const summon = {
    name: req.body.name,
    species: req.body.species,
    character_id: req.body.character_id
  };

  Summon.create(summon)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Summon."
      });
    });
};

// Retrieve all Summons
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = name ? { name: { [Op.like]: `%${name}%` } } : null;

  Summon.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Summons."
      });
    });
};

// Find single Summon with an id
exports.findOne = (req, res) => {
  const id = req.params.id;
  Summon.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Summon with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Summon with id=" + id
      });
    });
};

// Update a Summon by the id
exports.update = (req, res) => {
  const id = req.params.id;
  Summon.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Summon was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Summon with id=${id}. Maybe Summon was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Summon with id=" + id
      });
    });
};

// Delete a Summon with the specified id
exports.delete = (req, res) => {
  const id = req.params.id;
  Summon.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Summon was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete Summon with id=${id}. Maybe Summon was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Summon with id=" + id
      });
    });
};

// Delete all Summons
exports.deleteAll = (req, res) => {
  Summon.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Summons were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Summons."
      });
    });
};
