const {con} = require ('./Sequelize.js');
const {users} = require('./users.js');

const iteams = new con.define('iteams', {
    iteamid: {
    type: con.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  iteamName: {
    type: con.STRING,
    allowNull: false,
  },
  iteamPrice: {
    type: con.STRING,
    allowNull: false,
  },
  createAt:{
    type: con.DATE,
    defaultValue: con.NOW,
  }
}
);

// define the relationship 
users.hasMany(iteams, { foreignKey: 'iteamid' });
iteams.belongsTo(users, { foreignKey: 'userid' });



module.exports = iteams;


