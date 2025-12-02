module.exports = (sequelize, Sequelize) => {
  const TailedBeast = sequelize.define("tailedBeast", {
    animal: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    name: {
      type: Sequelize.STRING,
      unique: true
    },
    description: {
      type: Sequelize.TEXT
    },
    status: {
      type: Sequelize.ENUM("alive", "sealed", "deceased"),
      defaultValue: "alive"
    },
    chakraNature_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "chakraNatures",
        key: "id"
      }
    }

  });
  return TailedBeast;
};