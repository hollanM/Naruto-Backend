const db = require("../models");
const AkatsukiMember = db.akatsukiMembers;
const Op = db.Sequelize.Op;

// Create AkatsukiMember
exports.create = (req, res) => {
  if (!req.body.character_id || !req.body.akatsuki_id) {
    res.status(400).send({ 
      message: "Content can not be empty!" 
    });
    return;
  }

  const member = {
    character_id: req.body.character_id,
    akatsuki_id: req.body.akatsuki_id,
    status: req.body.status ? req.body.status : "active"
  };

  AkatsukiMember.create(member)
    .then(data => 
      res.send(data))
    .catch(err => 
      res.status(500).send({ 
        message: err.message || "Some error occurred while creating AkatsukiMember." 
      }));
};

// Retrieve all AkatsukiMembers
exports.findAll = (req, res) => {
  const status = req.query.status;
  const condition = status ? { status: { [Op.like]: `%${status}%` } } : null;

  db.akatsukiMembers.findAll({
    where: condition,
    include: [
      { model: db.characters, as: "character" },
      { model: db.akatsuki, as: "akatsuki" }
    ]
  })
    .then(data => res.send(data))
    .catch(err => res.status(500).send({
      message: err.message || "Error retrieving AkatsukiMembers."
    }));
};


// Find one AkatsukiMember by id
exports.findOne = (req, res) => {
  const id = req.params.id;
  AkatsukiMember.findByPk(id)
    .then(data => {
      if (data) res.send(data);
      else res.status(404).send({ 
        message: `Cannot find AkatsukiMember with id=${id}.` 
      });
    })
    .catch(err => 
      res.status(500).send({ 
        message: "Error retrieving AkatsukiMember with id=" + id }));
};

// Update AkatsukiMember
exports.update = (req, res) => {
  const id = req.params.id;
  AkatsukiMember.update(req.body, { where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ 
        message: "AkatsukiMember was updated successfully." });
      else res.send({ message: `Cannot update AkatsukiMember with id=${id}. Maybe not found or body empty!` });
    })
    .catch(err => res.status(500).send({ message: "Error updating AkatsukiMember with id=" + id }));
};

// Delete AkatsukiMember
exports.delete = (req, res) => {
  const id = req.params.id;
  AkatsukiMember.destroy({ where: { id: id } })
    .then(num => {
      if (num == 1) res.send({ 
        message: "AkatsukiMember was deleted successfully!" 
      });
      else res.send({ 
        message: `Cannot delete AkatsukiMember with id=${id}. Maybe not found!` 
      });
    })
    .catch(err => 
      res.status(500).send({ 
        message: "Could not delete AkatsukiMember with id=" + id 
      }));
};

// Delete all AkatsukiMembers
exports.deleteAll = (req, res) => {
  AkatsukiMember.destroy({ 
    where: {}, 
    truncate: false 
  })
    .then(nums => 
      res.send({ 
        message: `${nums} AkatsukiMembers were deleted successfully!` 
      }))
    .catch(err => 
      res.status(500).send({ 
        message: err.message || "Some error occurred while removing all AkatsukiMembers." 
      }));
};
