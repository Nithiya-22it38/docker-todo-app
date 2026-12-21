const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const url = process.env.MONGO_URL || 'mongodb://admin:password@localhost:27017';
const client = new MongoClient(url);

async function start() {
  await client.connect();
  const tasks = client.db('todo-app').collection('tasks');

  app.get('/tasks', async (req, res) => {
    res.json(await tasks.find().toArray());
  });

  app.post('/tasks', async (req, res) => {
    const result = await tasks.insertOne({ title: req.body.title });
    res.json({ _id: result.insertedId, title: req.body.title });
  });

  app.delete('/tasks/:id', async (req, res) => {
    await tasks.deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ deleted: true });
  });

  app.listen(3000, () => console.log('App running on port 3000'));
}

start().catch(err => { console.error(err); process.exit(1); });