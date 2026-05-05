const {con} = require ('./Sequelize.js');
const {users} = require('./users.js');
const {iteams} = require('./iteams.js');

const bying = new con.define('bying', {
    byingid: {
    type: con.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
    quantity: {
    type: con.INTEGER,
    allowNull: false,
  },
  createAt:{
    type: con.DATE,
    defaultValue: con.NOW,
  },
  userid: {
    type: con.INTEGER,
    allowNull: false,
    foringKey: true,
  },
    iteamid: {
    type: con.INTEGER,
    allowNull: false,
    foringKey: true,
  },


}
);

// define the relationship
users.hasMany(bying, { foreignKey: 'userid' });
bying.belongsTo(users, { foreignKey: 'userid' });
iteams.hasMany(bying, { foreignKey: 'iteamid' });
bying.belongsTo(iteams, { foreignKey: 'iteamid' });

module.exports = bying;