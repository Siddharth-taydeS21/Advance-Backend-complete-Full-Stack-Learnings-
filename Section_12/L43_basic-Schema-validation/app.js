import { Db, MongoClient } from "mongodb";

const client = new MongoClient('mongodb://127.0.0.1:27017/')
await client.connect();

const db = client.db('test');

// adding basic schema validation for DB documents 
await db.command({
    collMod: 'users',
    validator : {
        name: {$type: 'string'},
        age: {$type: 'int', $gte: 18, $lte: 80},
        occupation: {$type: 'string'},
        interests: {$type: 'array'},
    }
})

// TOW DIFFERENT WAYS TO CREATE EMPTY COLLECTIONS IN A DATABASE
// 1st using db.createCollection method
await db.createCollection('users');

// 2end using db.command method
await db.command({create: 'users'})

// TOW DIFFERENT WAYS TO CREATE EMPTY COLLECTIONS WITH SCHEMA VALIDATION ENABLED
// 1st
await db.createCollection('users', {
    validator: {
        name: { $type: 'string' },
        age: { $type: 'int', $gte: 18, $lte: 80 },
        occupation: { $type: 'string' },
        interests: { $type: 'array' },
    }
});

// 2end
await db.command({
    create: 'users',
    validator: {
        name: { $type: 'string' },
        age: { $type: 'int', $gte: 18, $lte: 80 },
        occupation: { $type: 'string' },
        interests: { $type: 'array' },
    }
})

try {
    const result = await collection.insertOne({
        name: 'sidd',
        age: 21, 
        occupation: 'software dev', 
        interests: ['coding', 'cricket']
    })
    console.log(result);
} catch (error) {
    console.log(error)
}

client.close()