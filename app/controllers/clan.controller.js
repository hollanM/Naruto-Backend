const db = require("../models");
const Clan = db.clans;
const Op = db.Sequelize.Op;

exports.create = (req, res) => {
  if (!req.body.name) 
    return res.status(400).send({ message: "Name required!" });
  const clan = { 
    name: req.body.name, 
    leader: req.body.leader, 
    kekkeiGenkai: req.body.kekkeiGenkai, 
    village_id: req.body.village_id };

  Clan.create(clan)
  .then(data => res.send(data))
  .catch(err => res.status(500).send({ 
    message: err.message 
  }));
};

exports.findAll = (req, res) => {
  const name = req.query.name;
  const condition = name ? { name: { [Op.like]: `%${name}%` } } : null;
  Clan.findAll({ where: condition })
  .then(data => res.send(data))
  .catch(err => 
    res.status(500).send({ 
      message: err.message 
    }));
};

exports.findOne = (req, res) => {
  Clan.findByPk(req.params.id)
  .then(data => data ? res.send(data) : res.status(404).
  send({ message: "Clan not found." }))
    .catch(err => res.status(500).send({ message: err.message }));
};

exports.update = (req, res) => {
  Clan.update(req.body, { where: { id: req.params.id } })
  .then(num => num == 1 ? res.send({ 
    message: "Clan updated." 
  }) : res.send({ 
    message: "Clan not found." 
  }))
    .catch(err => 
      res.status(500).send({ 
        message: err.message 
      }));
};

exports.delete = (req, res) => {
  Clan.destroy({ where: { id: req.params.id } })
  .then(num => num == 1 ? res.send({ 
    message: "Clan deleted." 
  }) : res.send({ 
    message: "Clan not found." 
  }))
    .catch(err => 
      res.status(500).send({ 
        message: err.message 
      }));
};

exports.deleteAll = (req, res) => {
  Clan.destroy({ 
    where: {}, 
    truncate: false 
  })
  .then(nums => res.send({ 
    message: `${nums} Clans deleted.` 
  }))
    .catch(err => 
      res.status(500).send({ 
      message: err.message 
    }));
};
