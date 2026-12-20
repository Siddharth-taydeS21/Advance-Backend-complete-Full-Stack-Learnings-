import { MongoClient } from "mongodb";

const client = new MongoClient('mongodb://127.0.0.1:27017');
await client.connect()

const db = client.db('todosApp');
const collection = db.collection('todos');

// console.log(await cursor.next())
// console.log(await cursor.hasNext())

// while (await cursor.hasNext()) {
//     console.log(await cursor.next())
//     if (!await cursor.hasNext()) {
//         console.log(`documents ended!`)
//         break; 
//     }
// }

// SOME MORE METHODS OF CURSOR ====
// .limit();
// .skip();
// .sort();
// .map()

const cursor = collection
.find()
.skip(0)
.sort({title: -1})
.limit(10)
.map(({title, completed}) => ({title, completed}))

const data = await cursor.toArray();
console.log(data)


client.close();