module.exports = (sequelize, Sequelize) => {
  const Clan = sequelize.define("clan", {
    name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    leader: {
      type: Sequelize.STRING
    },
    kekkeiGenkai: {
      type: Sequelize.STRING
    }
  },{
    indexes: [
      { fields: ["name"] },
    ]
  });
  return Clan;
};