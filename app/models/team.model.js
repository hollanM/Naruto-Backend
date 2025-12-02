module.exports = (sequelize, Sequelize) => {
  const Team = sequelize.define("team", {
   name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    team_leader: {
      type: Sequelize.INTEGER,
      references: {
        model: "characters",
        key: "id"
      }
    }
  },{
    indexes: [
      { fields: ["team_leader"] }
    ]
  });
  return Team;
};