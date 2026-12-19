import {MongoClient} from 'mongodb';
// creating and connecting with client 
const client = new MongoClient('mongodb://localhost:27017/');

// creating and accessing custom DB : client.db('dbname') 
const fruitsDB = client.db('fruitsDB');

// create operation on collection : collectionName.insertOne(), .insertMany() 
const fruitsCollection = fruitsDB.collection('fruitsCollection')
// const result = await fruitsCollection.insertOne({name: 'apple', price: '3.00 $'})
const result2 = await fruitsCollection.insertMany([
    {name: 'mango', price: '3.00 $'},
    {name: 'orange', price: '3.00 $'},
    {name: 'banana', price: '3.00 $'},
])
// console.log(result)
console.log(result2)

console.log(await fruitsCollection.find().toArray())