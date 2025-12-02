const dbConfig = require("../config/db.config.js");
const Sequelize = require("sequelize");
const sequelize = new Sequelize(dbConfig.DB, dbConfig.USER, dbConfig.PASSWORD, {
  host: dbConfig.HOST,
  dialect: dbConfig.dialect,
  operatorsAliases: false,
  pool: {
    max: dbConfig.pool.max,
    min: dbConfig.pool.min,
    acquire: dbConfig.pool.acquire,
    idle: dbConfig.pool.idle
  }
});
const db = {};
db.Sequelize = Sequelize;
db.sequelize = sequelize;
db.tutorials = require("./tutorial.model.js")(sequelize, Sequelize);
db.lessons = require("./lesson.model.js")(sequelize, Sequelize);

db.characters = require("./character.model.js")(sequelize, Sequelize);
db.clans = require("./clan.model.js")(sequelize, Sequelize);
db.villages = require("./village.model.js")(sequelize, Sequelize);
db.jutsu = require("./jutsu.model.js")(sequelize, Sequelize);
db.chakraNatures = require("./chakraNature.model.js")(sequelize, Sequelize);
db.missions = require("./mission.model.js")(sequelize, Sequelize);
db.akatsuki = require("./akatsuki.model.js")(sequelize, Sequelize);
db.akatsukiMembers = require("./akatsukiMember.model.js")(sequelize, Sequelize);
db.summons = require("./summon.model.js")(sequelize, Sequelize);
db.tailedBeasts = require("./tailedBeast.model.js")(sequelize, Sequelize);
db.jinchuriki = require("./jinchuriki.model.js")(sequelize, Sequelize);
db.teams = require("./team.model.js")(sequelize, Sequelize);



db.tutorials.hasMany(db.lessons, {
  as: 'lesson'
});
db.lessons.belongsTo(db.tutorials, {
  foreignKey: 'tutorialId', as: 'tutorial',
});



db.clans.hasMany(db.characters, { foreignKey: "clan_id", as: "members" });
db.characters.belongsTo(db.clans, { foreignKey: "clan_id", as: "clan" });


db.villages.hasMany(db.characters, { foreignKey: "village_id", as: "ninjas" });
db.characters.belongsTo(db.villages, { foreignKey: "village_id", as: "village" });


db.teams.hasMany(db.characters, { foreignKey: "team_id", as: "members" });
db.characters.belongsTo(db.teams, { foreignKey: "team_id", as: "team" });


db.villages.hasMany(db.teams, { foreignKey: "village_id", as: "teams" });
db.teams.belongsTo(db.villages, { foreignKey: "village_id", as: "village" });

db.chakraNatures.hasMany(db.jutsu, { foreignKey: "chakraNature_id", as: "jutsu" });
db.jutsu.belongsTo(db.chakraNatures, { foreignKey: "chakraNature_id", as: "chakraNature" });


db.chakraNatures.hasMany(db.tailedBeasts, { foreignKey: "chakraNature_id", as: "tailedBeasts" });
db.tailedBeasts.belongsTo(db.chakraNatures, { foreignKey: "chakraNature_id", as: "beastNature" });


db.villages.belongsTo(db.characters, { foreignKey: "hokage", as: "hokageCharacter" });
db.characters.hasOne(db.villages, { foreignKey: "hokage", as: "hokageOfVillage" });


db.villages.hasMany(db.missions, { foreignKey: "commissionedVillage", as: "commissionedMissions" });
db.missions.belongsTo(db.villages, { foreignKey: "commissionedVillage", as: "commissionedBy" });


db.teams.hasMany(db.missions, { foreignKey: "team_id", as: "missions" });
db.missions.belongsTo(db.teams, { foreignKey: "team_id", as: "team" });


db.characters.hasMany(db.summons, { foreignKey: "character_id", as: "summons" });
db.summons.belongsTo(db.characters, { foreignKey: "character_id", as: "summoner" });


db.tailedBeasts.hasOne(db.jinchuriki, { foreignKey: "tailedBeast_id", as: "jinchuriki" });
db.jinchuriki.belongsTo(db.tailedBeasts, { foreignKey: "tailedBeast_id", as: "tailedBeast" });


db.characters.hasOne(db.jinchuriki, { foreignKey: "character_id", as: "jinchuriki" });
db.jinchuriki.belongsTo(db.characters, { foreignKey: "character_id", as: "character" });


//(Many-to-Many)
db.characters.belongsToMany(db.jutsu, { through: "CharacterJutsu", as: "jutsu" });
db.jutsu.belongsToMany(db.characters, { through: "CharacterJutsu", as: "users" });


db.characters.belongsToMany(db.missions, { through: "CharacterMission", as: "missions" });
db.missions.belongsToMany(db.characters, { through: "CharacterMission", as: "participants" });

db.characters.belongsToMany(db.akatsuki, { 
  through: db.akatsukiMembers, 
  foreignKey: "character_id", 
  otherKey: "akatsuki_id", 
  as: "akatsukiGroup" 
});

db.akatsuki.belongsToMany(db.characters, { 
  through: db.akatsukiMembers, 
  foreignKey: "akatsuki_id", 
  otherKey: "character_id", 
  as: "members" 
});

db.akatsukiMembers.belongsTo(db.characters, { foreignKey: "character_id", as: "character" });
db.akatsukiMembers.belongsTo(db.akatsuki, { foreignKey: "akatsuki_id", as: "akatsuki" });


module.exports = db;