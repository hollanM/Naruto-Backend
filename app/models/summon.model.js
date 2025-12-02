module.exports = (sequelize, Sequelize) => {
  const Summon = sequelize.define("summon", {
   name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    species: {
      type: Sequelize.STRING
    },
    description: {
      type: Sequelize.TEXT
    }
  });
  return Summon;
};