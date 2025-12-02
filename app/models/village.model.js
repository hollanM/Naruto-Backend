module.exports = (sequelize, Sequelize) => {
  const Village = sequelize.define("village", {
   name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    country: {
      type: Sequelize.STRING
    },
   hokage: {
      type: Sequelize.INTEGER,
      references: {
        model: "characters",
        key: "id"
      },
      onDelete: "SET NULL",
      onUpdate: "CASCADE"
    }
  },{
    indexes: [
      { fields: ["name"] },
      { fields: ["country"] }
    ]
  });
  return Village;
};