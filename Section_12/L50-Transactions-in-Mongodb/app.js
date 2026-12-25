import { Db, MongoClient } from "mongodb";

const client = new MongoClient('mongodb://127.0.0.1:27017/?replicaSet=my_replica_set')
await client.connect();

const db = client.db();
const usersCollection = db.collection('users');
const dirsCollection = db.collection('directories');

// creating a session for both write operations 
const session = client.startSession();

try {
    // starting a session
    session.startTransaction()
    console.log('transaction Initiated..')
    await dirsCollection.insertOne({name: 'db', userID: 'soham'}, {session}) // connecting both write operations with a sessions 
    await usersCollection.insertOne({name: 'soham', rootDirId: 'db'}, {session}) // connecting both write operations with a sessions 
    
    // ending the session after all write operations 
    await session.commitTransaction();
    console.log('transaction succeeded..')
} catch (error) {
    console.log({error})
    await session.abortTransaction()
    console.log('transaction aborted due to an error..')
}

client.close()
console.log('client disconnected.')