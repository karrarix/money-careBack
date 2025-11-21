const mysql = require('mysql2/promise');
require('dotenv').config();

const databaseConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 20,
    queueLimit: 0,
};

const pool = mysql.createPool(databaseConfig);


// Test the connection
(async () => {
  try {
    console.log(`Attempting to connect to database: ${process.env.DB_NAME || 'studentDatabase'}`);
    const connection = await pool.getConnection(); // This is just for a connection test
    console.log('Successfully connected to the database.');
    connection.release();
  } catch (error) {
    console.error('Failed to connect to the database:', error);
    // Exit the process if the database connection fails on startup
    process.exit(1);
  }
})();
/**
 * @param {string} [id] - The id of the user to retrieve.
 * @returns {Promise<Array>} - Returns a promise that resolves to an array of users.
 */
 const getUsers = async (id) => {
    try {
        const [rows] = await pool.query(`SELECT * FROM users ${id ? 'WHERE id = ?' : ''}`, id ? [id] : []);
        return rows;
    } catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
};

/**
 * @param {string} [id] - The id of the user to retrieve.
 * @returns {Promise<Array>} - Returns a promise that resolves to an array of users.
 */
const deleteUser = async (id) => {
    try {
        const [rows] = await pool.query(`DELETE FROM users ${id ? 'WHERE id = ?' : ''}`, id ? [id] : []);
        return rows;
    }
    catch (error) {
        console.error('Error deleting users:', error);
        throw error;
    }
};


/**
 * @param {Object} userData - The user data to update.
 * @param {string} userData.id - The ID of the user.
 * @param {string} userData.username - The username of the user.
 * @param {string} userData.email - The email of the user.
 * @param {string} userData.password - The password of the user.
 * @returns {Promise<Array>} - Returns a promise that resolves to an array of users.
 */
const updateUser = async (userData) => {
    try {
        const { id, username, email, password } = userData;
        const [rows] = await pool.query(`UPDATE users SET username = ?, email = ?, password = ? WHERE id = ?;`, [username, email, password, id]);
        return rows;
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
};


/**
 * @param {Object} userData - The user data to insert.
 * @param {string} userData.username - The username of the user.
 * @param {string} userData.email - The email of the user.
 * @param {string} userData.password - The password of the user.
 * @returns {Promise<Array>} - Returns the MySQL connection pool.
 */
const addUser = async (userData) => {
    try {
        const { username, email, password } = userData;
        const [result] = await pool.query(`INSERT INTO users (username, email, password) VALUES (?, ?, ?);`, [username, email, password]);
        return result;
    } catch (error) {
        console.error('Error adding user:', error);
        throw error;
    }
};



/**
 * 
 * @param {string} [iteamName] - The iteamName of the iteam to retrieve.
 * @returns {Promise<Array>}
 */

const getIteamsName = async (iteamName) => {
    try {
        const [rows]= await pool.query(`SELECT name FROM iteamsName ${iteamName ? 'WHERE iteamName = ?' : ''}`, iteamName ? [iteamName] : []);
        return rows;
    
    }catch (error){
        console.error('Error fetching iteams name:', error);
        throw error;
    }
};
/**
 * 
 * @param {number} [iteamId] - The ID of the iteam to delete.
 * @returns {Promise<Array>}
 */
const deleteIteamsName = async (iteamId) => {
    try {
        const [rows]= await pool.query(`DELETE FROM iteamsName ${iteamId ? 'WHERE id = ?' : ''}`, iteamId ? [iteamId] : []);
        return rows;
    }catch (error){
        console.error('Error deleting iteams name:', error);
        throw error;
    }
};
/**
 * @param {string} [iteam] - The iteam to retrieve.
 * @returns {Promise<Array>} - Returns a promise that resolves to an array of iteams.
 */

const getiteams = async (iteam) => {
    try {
        const [rows] = await pool.query(`SELECT * FROM iteams ${iteam ? 'WHERE iteam = ?' : ''}`, iteam ? [iteam] : []);
        return rows;
    } catch (error) {
        console.error('Error fetching iteams:', error);
        throw error;
    }
};

/**
 * @param {Object} iteamData - The iteam data to insert.
 * @param {string} iteamData.iteam - The name of the iteam.
 * @param {number} iteamData.price - The price of the iteam.
 * @returns {Promise<Array>} - Returns the MySQL connection pool.
 */
const addIteam = async (iteamData) => {
    try {
        const { iteam,  price } = iteamData;
        const [result] = await pool.query(`INSERT INTO iteams (iteam, price) VALUES (?, ?);`, [iteam, price] , `INSERT INTO iteamsName (name) VALUES (?);`, [iteam]);
        return result;
    } catch (error) {
        console.error('Error adding iteam:', error);
        throw error;
    }
};

/**
 * @param {number} iteamId - The ID of the iteam to delete.
 * @returns {Promise<void>}
 */
const deleteIteam = async (iteamId) => {
    try {
        const [result] = await pool.query(`DELETE FROM iteams WHERE id = ?;`, [iteamId]);
        return result;
    } catch (error) {   
        console.error('Error deleting iteam:', error);
        throw error;
    }
};

/**
 * @param {Object} iteamData - The iteam data to update.  
 * @returns {Promise<Array>} - Returns a promise that resolves to an array of iteams.  
 */
const updateIteam = async (iteamData) => {
    try {
        const { id, iteam, price } = iteamData;
        const [rows] = await pool.query(`UPDATE iteams SET iteam = ?, price = ? WHERE id = ?;`, [iteam, price, id]);
        return rows;
    } catch (error) {
        console.error('Error updating iteam:', error);
        throw error;
    }
};



module.exports = {
    
    getUsers,
    getiteams,
    getIteamsName, 
    addIteam,
    addUser,
    deleteUser,
    deleteIteam,
    deleteIteamsName,
    updateUser,
    updateIteam,
    
    
};