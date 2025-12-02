module.exports = (sequelize, Sequelize) => {
  const Mission = sequelize.define("mission", {
   name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    rank: {
      type: Sequelize.ENUM("S", "A", "B", "C", "D"),
      allowNull: false
    },
    client: {
      type: Sequelize.STRING
    },
    objective: {
      type: Sequelize.TEXT
    },
    status: {
      type: Sequelize.ENUM("pending", "in-progress", "completed", "failed"),
      defaultValue: "pending"
    },
    commissionedVillage: {
      type: Sequelize.INTEGER,
      references: {
        model: "villages",
        key: "id"
        }
    }
  },{
    indexes: [
      { fields: ["rank"] },
      { fields: ["status"] }
    ]
  });
  return Mission;
};