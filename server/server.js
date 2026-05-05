const express = require('express');
const db = require('./database.js');
const app = express();
require('dotenv').config();

app.get ("/", (req,res)=>{
  res.json("the server is running")
})


app.get('/test_front', (req, res) => {
  if(req.query.id){
    db.getUsers(req.query.id).then(result => {
      res.json(result);})}else{
db.getiteams().then(result => {
  res.json(result);
}).catch(error => {
  res.status(500).json({error : error});

});

}});

app.patch('/test_front/edit', (req, res) => {
  const data = req.body;
  db.updateiteam(data.id , data.iteamName , data.iteamPrice).then(result => {
    res.json(result);}).catch(error => {
      res.status(500).json({error : error});
    
    });
}
)
app.post('/test_front/add', (req, res) => {
  const data = req.body;
  db.additem(data.iteamName , data.iteamPrice).then(result => {
    res.json(result);}).catch(error => {
      res.status(500).json({error : error});
    
    });
}
)
app.delete('/test_front/delete', (req, res) => {
  const data = req.body;
  db.deleteiteam(data.id).then(result => {
    res.json(result);}).catch(error => {
      res.status(500).json({error : error});
    
    });
}
)


app.listen( process.env.PORT, () => {
  console.log(`Example app listening on ${process.env.DB_HOST}:${process.env.PORT} !`);
});
