import {MongoClient, ObjectId} from 'mongodb';
// creating and connecting with client 
const client = new MongoClient('mongodb://localhost:27017/');

// creating and accessing custom DB : client.db('dbname') 
const fruitsDB = client.db('fruitsDB');
const fruitsCollection = fruitsDB.collection('fruitsCollection');

// delete operation on a document in a collection : collectionName.deleteOne(), .deleteMany() 
const result = await fruitsCollection.deleteOne({_id: new ObjectId('6b2676aeaa5a3a282eef211e')});
console.log(result);

const testCollection = fruitsDB.collection('testCollection');
await testCollection.insertOne({name: 'apple', price: '3.00 $'});

// delete operation on collection : collectionName.drop()
const result2 = await testCollection.drop()
console.log(result2);

// delete operation on database : db.dropDatabase()
const result3 = await fruitsDB.dropDatabase();
console.log(result3);