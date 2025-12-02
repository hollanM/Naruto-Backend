module.exports = (sequelize, Sequelize) => {
  const Character = sequelize.define("character", {
    name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    sex: {
      type: Sequelize.ENUM("male", "female"),
      allowNull: false
    },
    health: {
      type: Sequelize.ENUM("alive", "dead", "sealed", "reanimated"),
      allowNull: false,
      defaultValue: "alive"
    },
    rank: {
      type: Sequelize.ENUM("genin", "chunin", "jonin", "kage", "anbu", "rogue", "civilian", "kunoichi"),
      allowNull: false,
      defaultValue: "civilian"
    }
  },{
    indexes: [
      { fields: ["rank"] },
      { fields: ["health"] }
    ]
  }
);
  return Character;
};