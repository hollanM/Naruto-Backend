const db = require("../models");
const Jinchuriki = db.jinchuriki;
const Op = db.Sequelize.Op;

// Create Jinchuriki
exports.create = (req, res) => {
  if (!req.body.character_id || !req.body.tailedBeast_id) {
    return res.status(400).send({
      message: "Character ID and Tailed Beast ID are required."
    });
  }

  const jinchuriki = {
    character_id: req.body.character_id,
    tailedBeast_id: req.body.tailedBeast_id,
    seal_type: req.body.seal_type,
    status: req.body.status || "alive"
  };

  Jinchuriki.create(jinchuriki)
    .then(data => res.send(data))
    .catch(err =>
      res.status(500).send({
        message: err.message || "Error creating Jinchuriki."
      })
    );
};

// Retrieve all Jinchuriki
exports.findAll = (req, res) => {
  const { character_id, tailedBeast_id, status } = req.query;

  let condition = {};
  if (character_id) condition.character_id = character_id;
  if (tailedBeast_id) condition.tailedBeast_id = tailedBeast_id;
  if (status) condition.status = status;

  Jinchuriki.findAll({
    where: condition,
    include: [
      { model: db.characters, as: "character", attributes: ["id", "name"] },
      { 
        model: db.tailedBeasts, 
        as: "tailedBeast", 
        attributes: ["id", "name", "animal", "status", "description"],
        include: [
          { model: db.chakraNatures, as: "beastNature", attributes: ["id", "nature"] }
        ]
      }
    ]
  })
    .then(data => res.send(data))
    .catch(err =>
      res.status(500).send({
        message: err.message || "Error retrieving Jinchuriki."
      })
    );
};

// Find one Jinchuriki
exports.findOne = (req, res) => {
  const id = req.params.id;

  Jinchuriki.findByPk(id, {
    include: [
      { model: db.characters, as: "character", attributes: ["id", "name"] },
      { 
        model: db.tailedBeasts, 
        as: "tailedBeast", 
        attributes: ["id", "name", "animal", "status", "description"],
        include: [
          { model: db.chakraNatures, as: "beastNature", attributes: ["id", "nature"] }
        ]
      }
    ]
  })
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ message: `Cannot find Jinchuriki with id=${id}.` });
    })
    .catch(err =>
      res.status(500).send({
        message: "Error retrieving Jinchuriki with id=" + id
      })
    );
};


// Update a Jinchuriki by the id
exports.update = (req, res) => {
  const id = req.params.id;

  Jinchuriki.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Jinchuriki was updated successfully." });
      } else {
        res.send({
          message: `Cannot update Jinchuriki with id=${id}. Maybe not found or req.body is empty!`
        });
      }
    })
    .catch(err =>
      res.status(500).send({
        message: "Error updating Jinchuriki with id=" + id
      })
    );
};

// Delete a Jinchuriki with the specified id
exports.delete = (req, res) => {
  const id = req.params.id;

  Jinchuriki.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) {
        res.send({ message: "Jinchuriki was deleted successfully!" });
      } else {
        res.send({ message: `Cannot delete Jinchuriki with id=${id}. Maybe not found!` });
      }
    })
    .catch(err =>
      res.status(500).send({
        message: "Could not delete Jinchuriki with id=" + id
      })
    );
};

// Delete all Jinchuriki
exports.deleteAll = (req, res) => {
  Jinchuriki.destroy({ where: {}, truncate: false })
    .then(nums => res.send({ message: `${nums} Jinchuriki were deleted successfully!` }))
    .catch(err =>
      res.status(500).send({
        message: err.message || "Some error occurred while removing all Jinchuriki."
      })
    );
};
