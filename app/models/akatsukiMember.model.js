module.exports = (sequelize, Sequelize) => {
  const AkatsukiMember = sequelize.define("akatsukiMember", {
   character_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "characters",
        key: "id"
      },
      onDelete: "CASCADE"
    },
    akatsuki_id: {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: "akatsuki",
        key: "id"
      },
      onDelete: "CASCADE"
    },
    status: {
      type: Sequelize.ENUM("active", "former", "deceased"),
      defaultValue: "active"
    }
    },{
    indexes: [
      { fields: ["status"] },
    ]
  })
  return AkatsukiMember;
};