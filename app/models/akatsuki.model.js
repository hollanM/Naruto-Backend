module.exports = (sequelize, Sequelize) => {
  const Akatsuki = sequelize.define("akatsuki", {
   founder: {
      type: Sequelize.STRING
    },
    goal: {
      type: Sequelize.TEXT
    },
  });
  return Akatsuki;
};