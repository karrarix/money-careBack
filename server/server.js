const express = require('express');
const db = require('./database/database.js');
const dotenv = require('dotenv');
import cores from 'cores';
cores();
dotenv.config();
const app = express();


app.get('/', (req, res) => {
const data = req.body;
db.addUserUsers(data).then(result => {
  res.json(result);
}).catch(error => {
  res.status(500).json({ error: 'Failed to add user' });

});

});


app.listen( process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}!`);
});
