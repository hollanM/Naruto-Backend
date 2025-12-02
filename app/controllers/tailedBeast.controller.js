const db = require("../models");
const TailedBeast = db.tailedBeasts;
const Op = db.Sequelize.Op;

// Create and Save a new TailedBeast
exports.create = (req, res) => {
  const { name, animal, status, description, chakraNature_id } = req.body;

  if (!name || !animal) {
    return res.status(400).send({
      message: "Name and Animal are required."
    });
  }

  const validStatuses = ["alive", "sealed", "deceased"];
  if (status && !validStatuses.includes(status)) {
    return res.status(400).send({ message: "Invalid status value." });
  }

  const tailedBeast = { name, animal, status, description, chakraNature_id };

  TailedBeast.create(tailedBeast)
    .then(data => res.send(data))
    .catch(err =>
      res.status(500).send({
        message: err.message || "Some error occurred while creating the TailedBeast."
      })
    );
};

// Retrieve all TailedBeasts
exports.findAll = (req, res) => {
  const { name, animal, status, chakraNature_id } = req.query;

  let condition = {};
  if (name) condition.name = { [Op.like]: `%${name}%` };
  if (animal) condition.animal = { [Op.like]: `%${animal}%` };
  if (status) condition.status = status;
  if (chakraNature_id) condition.chakraNature_id = chakraNature_id;

  TailedBeast.findAll({
    where: condition,
    include: [
      {
        model: db.chakraNatures,
        as: "beastNature",
        attributes: ["id", "nature"]
      }
    ]
  })
    .then(data => res.send(data))
    .catch(err =>
      res.status(500).send({
        message: err.message || "Some error occurred while retrieving TailedBeasts."
      })
    );
};

// Find a single TailedBeast with an id
exports.findOne = (req, res) => {
  const id = req.params.id;

  TailedBeast.findByPk(id, {
    include: [
      {
        model: db.chakraNatures,
        as: "beastNature",
        attributes: ["id", "name"]
      }
    ]
  })
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find TailedBeast with id=${id}.` });
    })
    .catch(err =>
      res.status(500).send({
        message: "Error retrieving TailedBeast with id=" + id
      })
    );
};

// Update a TailedBeast by the id
exports.update = (req, res) => {
  const id = req.params.id;

  TailedBeast.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "TailedBeast was updated successfully." });
      } else {
        res.send({
          message: `Cannot update TailedBeast with id=${id}. Maybe not found or req.body is empty!`
        });
      }
    })
    .catch(err =>
      res.status(500).send({
        message: "Error updating TailedBeast with id=" + id
      })
    );
};

// Delete a TailedBeast with the specified id
exports.delete = (req, res) => {
  const id = req.params.id;

  TailedBeast.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "TailedBeast was deleted successfully!" });
      } else {
        res.send({ message: `Cannot delete TailedBeast with id=${id}. TailedBeast was not found!` });
      }
    })
    .catch(err =>
      res.status(500).send({
        message: "Could not delete TailedBeast with id=" + id
      })
    );
};

// Delete all TailedBeasts
exports.deleteAll = (req, res) => {
  TailedBeast.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} TailedBeasts were deleted successfully!` }))
    .catch(err =>
      res.status(500).send({
        message: err.message || "Some error occurred while removing all TailedBeasts."
      })
    );
};
