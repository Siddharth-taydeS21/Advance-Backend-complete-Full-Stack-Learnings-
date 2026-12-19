import {MongoClient, ObjectId} from 'mongodb';
// creating and connecting with client 
const client = new MongoClient('mongodb://localhost:27017/');
const todosDB = client.db('todosApp');
const usersCollection = todosDB.collection('users')

// update and replace operations on a databases : collectionName.updateOne(), .updateMany(), collectionName.replaceOne(), 
const updateResult = await usersCollection.updateOne({_id: new ObjectId('6b262c5f499e67d3320aa984')}, {$set: {userName: 'Siddharth'}})
console.log(updateResult);

const replaceResult = await usersCollection.replaceOne({_id: new ObjectId('6b262c5f499e67d3320aa984')}, {message: 'user Not Exists'})
console.log(replaceResult)

await client.close()