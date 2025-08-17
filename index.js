const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const express = require('express');
require('dotenv').config()
const cors = require('cors');
const app =express();
const port =process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.iizh0he.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;



// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

async function run (){
try{
 // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();

   const freelanceCollection =client.db('freelanceDb').collection('freelancer');
  //  all task get
app.get('/freelancer',async(req,res)=>{
  const result =await freelanceCollection.find().toArray();
  res.send(result);
})
// only 6 task get
app.get('/task',async(req,res)=>{
  const result =await freelanceCollection.find().sort({deadline:1}).limit(6).toArray();
  res.send(result)
})
// only login user get
app.get('/freelancer/:email',async(req,res)=>{
  const email =req.params.email;
  console.log(email)
  const query ={email:email};
  const result =await freelanceCollection.find(query).toArray();
  console.log(result);
  res.send(result);
})
// user specific tasks
app.get('/freelancer/single/:id',async(req,res)=>{
  const id = req.params.id;
  const query ={_id:new ObjectId(id)};
  const result =await freelanceCollection.findOne(query)
  res.send(result);
})
app.post('/freelancer',async(req,res)=>{
  const freelaceTask =req.body;
  const result =await freelanceCollection.insertOne(freelaceTask)
  res.send(result);
})
// update
app.put('/freelancer/update/:id',async(req,res)=>{
  const id =req.params.id;
  const filter ={_id:new ObjectId(id)};
  const updateTask =req.body;
  const updateDoc ={
    $set:updateTask
  }
  const result =await freelanceCollection.updateOne(filter,updateDoc)
  res.send(result);
})
// bid
app.patch('/freelancer/bid/:id',async(req,res)=>{
  const id =req.params.id;
  const query ={_id:new ObjectId(id)}
  const updateDoc ={
    $inc:{bidsCount:1}
  }
  const result =await freelanceCollection.updateOne(query,updateDoc)
res.send(result)
})
// delete
app.delete('/freelancer/delete/:id',async(req,res)=>{
  const id =req.params.id;
  const query ={_id:new ObjectId(id)};
  const result =await freelanceCollection.deleteOne(query);
  res.send(result);
})
 
    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");
}
finally{

}
}
run().catch(console.dir);

app.get('/',(req,res)=>{
    res.send('Freelance marketplace server is runing')
});

app.listen(port,()=>{
    console.log(`Freelance marketplace server is running on port ${port}`)
})