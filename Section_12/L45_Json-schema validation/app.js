import { Db, MongoClient } from "mongodb";

const client = new MongoClient('mongodb://127.0.0.1:27017/')
await client.connect();

const db = client.db('test');

// ADDING JSON SCHEMA VALIDATION USING db.createCollection() METHOD
await db.createCollection('users', {
    validator: {
        $jsonSchema: {
            required: ['_id', 'name', 'role', 'email', 'password'],
            properties: {
                _id: { bsonType: 'objectId' },
                name: { bsonType: 'string' },
                role: { bsonType: 'string' },
                email: { bsonType: 'string' },
                password: { bsonType: 'string' }
            },
            additionalProperties: false
        }
    }
})

// ADDING JSON SCHEMA VALIDATION USING db.command() METHOD (in node.js code)/ db.runCommand() (in mongo shell)
await db.command({
    collMod: 'users',
    validator: {
        $jsonSchema: {
         required: ['_id', 'name', 'role', 'email', 'password'],
         properties: {
            _id: { bsonType: 'objectId' },
            name: { bsonType: 'string' },
            role: { bsonType: 'string' },
            email: { bsonType: 'string' },
            password: { bsonType: 'string' }
         },
        additionalProperties: false
    }
}
})

try {
    const result = await db.command({
        insert: 'users',
        documents: [
            {name: 'sidd', role: 'admin', email: 'sidd@gmail.com', password: 'foot-ball'},
        ]
    })
    console.log(result);
} catch (error) {
    console.log(error)
}


client.close()