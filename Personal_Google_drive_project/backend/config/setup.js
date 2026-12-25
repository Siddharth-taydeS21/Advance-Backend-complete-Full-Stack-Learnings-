import { connectDB, client } from "./db.js";

try {
    const db = await connectDB();
    const command = 'collMod';

    await db.command({
        [command]: 'users',
        validator: {
            $jsonSchema: {
                bsonType: 'object',
                required: [
                    '_id',
                    'username',
                    'email',
                    'password',
                    'rootDirID'
                ],
                properties: {
                    _id: {
                        bsonType: 'objectId'
                    },
                    username: {
                        bsonType: 'string',
                        minLength: 4,
                        description: 'User name must have more that 3 characters'
                    },
                    email: {
                        bsonType: 'string',
                        pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+.[a-zA-Z]{2,}$',
                        description: 'Provided email is not a valid email'
                    },
                    password: {
                        bsonType: 'string',
                        minLength: 4,
                        description: 'Password must have more that 3 characters'
                    },
                    rootDirID: {
                        bsonType: 'objectId'
                    }
                },
                additionalProperties: false
            }
        },
        validationAction: 'error',
        validationLevel: 'strict'
    });

    await db.command({
        [command]: 'directories',
        validator: {
            $jsonSchema: {
                bsonType: 'object',
                required: [
                    '_id',
                    'name',
                    'parentDirID',
                    'userID'
                ],
                properties: {
                    _id: {
                        bsonType: 'objectId'
                    },
                    name: {
                        bsonType: 'string'
                    },
                    parentDirID: {
                        bsonType: [
                            'objectId',
                            'null'
                        ]
                    },
                    userID: {
                        bsonType: 'objectId'
                    }
                },
                additionalProperties: false
            }
        },
        validationAction: 'error',
        validationLevel: 'strict'
    });

    await db.command({
        [command]: 'files',
        validator: {
            $jsonSchema: {
                bsonType: 'object',
                required: [
                    '_id',
                    'name',
                    'extension_name',
                    'parentDirID',
                    'userID'
                ],
                properties: {
                    _id: {
                        bsonType: 'objectId'
                    },
                    name: {
                        bsonType: 'string'
                    },
                    extension_name: {
                        bsonType: 'string'
                    },
                    parentDirID: {
                        bsonType: 'objectId'
                    },
                    userID: {
                        bsonType: 'objectId'
                    }
                },
                additionalProperties: false
            }
        },
        validationAction: 'error',
        validationLevel: 'strict'
    });
} catch (error) {
    console.log('Error while setting up the Database, Error: ', error)
} finally {
    client.close();
}