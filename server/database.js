//importing the required modules
// const { Pool } = require('pg');
const dotenv = require('dotenv');
dotenv.config();
const { users } = require('./models/users');
const { iteams } = require('./models/iteams');
const {con} = require('./models/Sequelize.js');
const mysql = require('mysql2');
const bying = require('./models/bying.js');
const {bcrypt} = require('bcrypt'); 


// hashing the password before saving it to the database
async function hp (password){
  try {const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);
return hashedPassword;
  } catch (error) {
    console.error('Error hashing password:', error);
    throw error;
  }
}

// get all users from the database
async function getusers(id){
  try {if(!id){
    return await users.findAll();
  }else{
    return await users.findOne({ where: { id } });
  }
  } catch (error) {    console.error('Error fetching users:', error);
    throw error;
  }
}

// add a new user to the database
async function adduser(name, email, password) {
  try { await users.create({ name, email, password: await hp(password) });
  } catch (error) {
    console.error('Error adding user:', error);
    throw error;
  }
}

// update an existing user in the database
async function updateuser(id, name, email, password) {
  try { await users.update({ name, email, password: await hp(password) }, { where: { id } });
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
}

// delete a user from the database
async function deleteuser(id) {
  try { await users.destroy({ where: { id } });
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
}


// get all iteams from the database 
async function getiteams(id) {
  try {if(!id ){
    return await iteams.findAll();
  }else{ return await iteams.findAll({ where: { id } });  
} 
  } catch (error) {
    console.error('Error fetching iteams:', error);
    throw error;
  }
}

// add a new iteam to the database
async function additem( iteamName, iteamPrice) {
try { await iteams.create({iteamName, iteamPrice });
} catch (error) {
  console.error('Error adding iteam:', error);
  throw error;
}
}

// update an existing iteam in the database
async function updateiteam(id, iteamName, iteamPrice) {
  try { await iteams.update({ iteamName, iteamPrice }, { where: { id } });
  } catch (error) {
    console.error('Error updating iteam:', error);
    throw error;
  }
}

// delete an iteam from the database
async function deleteiteam(id) {
  try { await iteams.destroy({ where: { id } });
  } catch (error) {
    console.error('Error deleting iteam:', error);
    throw error;
  }
}



// bying an iteam from the database iteams 
async function byingiteam(userid, iteamid, quantity) {
  try { await bying.create({ userid, iteamid, quantity });
  } catch (error) {
    console.error('Error bying iteam:', error);
    throw error;
  }
}

// delete a bying from the database
async function deletebying(id) {
  try { await bying.destroy({ where: { id } });
  } catch (error) {
    console.error('Error deleting bying:', error);
    throw error;
  }
}

// get all the bying from the database 
async function getbying(id) {
  try {if(!id){
    return await bying.findAll();
  }else{
    return await bying.findAll({ where: { id } });
  }
  } catch (error) {
    console.error('Error fetching bying:', error);
    throw error;
  }
}



module.exports = {
  getusers,
  getiteams,
  additem,
  updateiteam,
  deleteiteam,
  byingiteam,
  adduser,
  updateuser,
  deleteuser,
  deletebying,
  getbying,
  
};
 