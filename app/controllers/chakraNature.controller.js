const db = require("../models");
const ChakraNature = db.chakraNatures;
const Op = db.Sequelize.Op;

// Create and Save a new ChakraNature
exports.create = (req, res) => {
  if (!req.body.nature) {
    res.status(400).send({
      message: "Content can not be empty!"
    });
    return;
  }

  const chakraNature = {
    nature: req.body.nature,
    type: req.body.type,
    description: req.body.description
  };

  ChakraNature.create(chakraNature)
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while creating the ChakraNature."
      });
    });
};

// Retrieve all ChakraNatures
exports.findAll = (req, res) => {
  const nature = req.query.nature;
  var condition = nature ? { nature: { [Op.like]: `%${nature}%` } } : null;

  ChakraNature.findAll({ where: condition })
    .then(data => {
      res.send(data);
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while retrieving ChakraNatures."
      });
    });
};

// Find a single ChakraNature with an id
exports.findOne = (req, res) => {
  const id = req.params.id;
  ChakraNature.findByPk(id)
    .then(data => {
      if (data) {
        res.send(data);
      } else {
        res.status(404).send({
          message: `Cannot find ChakraNature with id=${id}.`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error retrieving ChakraNature with id=" + id
      });
    });
};

// Update a ChakraNature by the id 
exports.update = (req, res) => {
  const id = req.params.id;
  ChakraNature.update(req.body, {
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "ChakraNature was updated successfully."
        });
      } else {
        res.send({
          message: `Cannot update ChakraNature with id=${id}. Maybe not found or req.body is empty!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Error updating ChakraNature with id=" + id
      });
    });
};

// Delete a ChakraNature with the id
exports.delete = (req, res) => {
  const id = req.params.id;
  ChakraNature.destroy({
    where: { id: id }
  })
    .then(num => {
      if (num == 1) {
        res.send({
          message: "ChakraNature was deleted successfully!"
        });
      } else {
        res.send({
          message: `Cannot delete ChakraNature with id=${id}. Maybe not found!`
        });
      }
    })
    .catch(err => {
      res.status(500).send({
        message: "Could not delete ChakraNature with id=" + id
      });
    });
};

// Delete all ChakraNatures
exports.deleteAll = (req, res) => {
  ChakraNature.destroy({
    where: {},
    truncate: false
  })
    .then(nums => {
      res.send({ 
        message: `${nums} ChakraNatures were deleted successfully!` });
    })
    .catch(err => {
      res.status(500).send({
        message:
          err.message || "Some error occurred while removing all ChakraNatures."
      });
    });
};
