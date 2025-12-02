const db = require("../models");
const Village = db.villages;
const Op = db.Sequelize.Op;

// Create and Save a new Village
exports.create = (req, res) => {
  if (!req.body.name) {
    res.status(400).send({
      message: "Content can not be empty!"
    });
    return;
  }

  const village = {
    name: req.body.name,
    country: req.body.country,
    hokage: req.body.hokage
  };

  Village.create(village)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while creating the Village."
      });
    });
};

// Retrieve all Villages from the database.
exports.findAll = (req, res) => {
  const name = req.query.name;
  var condition = name ? { name: { [Op.like]: `%${name}%` } } : null;

  Village.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving Villages."
      });
    });
};

// Find a single Village with an id
exports.findOne = (req, res) => {
  const id = req.params.id;
  Village.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find Village with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving Village with id=" + id
      });
    });
};

// Update a Village by the id in the request
exports.update = (req, res) => {
  const id = req.params.id;
  Village.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Village was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update Village with id=${id}. Village was not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating Village with id=" + id
      });
    });
};

// Delete a Village with the specified id
exports.delete = (req, res) => {
  const id = req.params.id;
  Village.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "Village was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete Village with id=${id}. Village was not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete Village with id=" + id
      });
    });
};

// Delete all Villages
exports.deleteAll = (req, res) => {
  Village.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ message: `${nums} Villages were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Villages."
      });
    });
};
