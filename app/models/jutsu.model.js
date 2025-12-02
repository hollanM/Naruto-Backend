module.exports = (sequelize, Sequelize) => {
  const Jutsu = sequelize.define("jutsu", {
   name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    type: {
      type: Sequelize.ENUM("ninjutsu","taijutsu","genjutsu","kenjutsu","senjutsu","fuinjutsu","medical","space-time"),
      allowNull: false
    },
    description: {
      type: Sequelize.TEXT
    }
  },{
    indexes: [
      { fields: ["type"] },
    ]
  });
  return Jutsu;
};