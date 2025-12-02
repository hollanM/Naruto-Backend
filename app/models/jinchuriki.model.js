module.exports = (sequelize, Sequelize) => {
  const Jinchuriki = sequelize.define("jinchuriki", {
    seal_type: {
      type: Sequelize.STRING
    },
    status: {
      type: Sequelize.ENUM("alive", "former", "deceased"),
      defaultValue: "alive"
    },
    character_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    tailedBeast_id: {
      type: Sequelize.INTEGER,
      allowNull: false
    }

  });
  return Jinchuriki;
};