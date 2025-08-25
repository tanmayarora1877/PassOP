const express = require('express')
const { MongoClient } = require('mongodb');
const bodyparser=require('body-parser')
const dotenv=require('dotenv')
const cors=require('cors')
dotenv.config()
//Connection url
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);

// Database Name
const dbName = 'passop';
const app = express()
const port = 3000
app.use(bodyparser.json())
app.use(cors())
client.connect();
const db = client.db(dbName);


// get all the passwords
app.get('/', async(req, res) => {
    const collection = db.collection('passwords');
    const finalResult = await collection.find({}).toArray();
  res.json(finalResult)
})

// save a password
app.post('/', async(req, res) => {
    const password=req.body
    const collection = db.collection('passwords');
    const finalResult = await collection.insertOne(password)
  res.send({success:true,result:finalResult})
})


// delete a password by id
app.delete('/', async(req, res) => {
    const password=req.body
    const collection = db.collection('passwords');
    const finalResult = await collection.deleteOne(password)
  res.send({success:true,result:finalResult})
 
})

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`)
})