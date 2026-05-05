const {con} = require ('./Sequelize.js');
const {iteams} = require('./iteams.js');
const users = new con.define('users', {
    userid: {
    type: con.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: con.STRING,
    allowNull: false,
  },
  email: {
    type: con.STRING,
    allowNull: false,
  },
  password:{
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


module.exports = users;