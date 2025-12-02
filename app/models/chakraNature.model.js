module.exports = (sequelize, Sequelize) => {
  const ChakraNature  = sequelize.define("chakraNature", {
   type: {
      type: Sequelize.ENUM("basic", "kekkei-genkai", "kekkei-tota"),
      allowNull: false
    },
    nature: {
      type: Sequelize.STRING,
      allowNull: false
    },
    description: {
      type: Sequelize.TEXT
    }, 
  },{
    indexes: [
      { fields: ["type"] },
      { fields: ["nature"] }
    ]
  }
);
  return ChakraNature ;
};