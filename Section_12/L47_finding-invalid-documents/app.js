import { Db, MongoClient } from "mongodb";

const client = new MongoClient('mongodb://127.0.0.1:27017/')
await client.connect();

const db = client.db();
const collection = db.collection('users');

const collectionsList = await db.listCollections().toArray();

// find invalid docs query 
const schema = collectionsList[0].options.validator;
const invalidDocs = await collection.find({$nor: [schema]}).toArray()
console.log(invalidDocs);


// const result = await db.collection('users').insertMany([
//     {name: 'sidd', age: 26},
//     {name: 'guru', age: 21},
//     {name: 46, age: '26'},
//     {name: 'prem', age: 22},
//     {name: 'ritu', age: 81},
//     {name: 'sodhi', age: '26'},
//     {name: 50, age: ['35']},
//     {name: 'arfa', age: 26},
// ]);

// console.log(result);

client.close()