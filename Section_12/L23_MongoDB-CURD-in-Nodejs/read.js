import {MongoClient} from 'mongodb';
// creating and connecting with client 
const client = new MongoClient('mongodb://localhost:27017/');

// accessing default db : client.db()
const testDb = client.db();

// creating and accessing custom DB : client.db('dbname') 
const todosDB = client.db('todosApp')

// accessing collections inside a DB : db.collection('collectionName')
const collections = todosDB.collection('todos');

// read operation on collection : collectionName.find(), .findOne(), .findMany() 
console.log(await collections.find().toArray());
console.log(await collections.find({completed: false}).toArray())
