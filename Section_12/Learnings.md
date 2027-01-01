## Lecture 1 - Databases Intro 

### What is Databases - 
A database in a organized collection of data designed for efficient storage, data retrieval, and management for users and applications.

### Why we use database 
We use databases for : 
- Efficient storage of data
- Fast data retrievals
- Best for Data consistency and Integrity    
- Scalable data rich application 
- Best For Security
- Separation of concerns 

### What is DBMS (Database management systems)

A database management system consists of two main components:
1. Database server, which stores and organizes the data.
2. Database clients, which perform operations to retrieve and manipulate the data with the help of network requests.
Developers use databases and database clients in their code/applications to efficiently store, retrieve, and manipulate data with the help of database drivers, connectors, or packages. 

### What is ISAM

ISAM (Indexed Sequential Access Method) is a legacy method to store data in physical files in an indexed manner. The method was founded in the 1960s by IBM and its developers to store large Datasets across applications in an efficient way.

## Lecture 2 - Types of DataBases 

| **Feature**            | **Relational Databases**                                  | **Non-Relational Databases**                                                              |
| ---------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| **Data Structure**     | Organized into tables (rows and columns).                 | Stores data in formats like key-value pairs, documents, graphs, or column-family stores.  |
| **Schema**             | Fixed schema with predefined relationships.               | Flexible schema or schema-less; supports dynamic data structures.                         |
| **Relationships**      | Uses primary and foreign keys to establish relationships. | Typically embeds related data within documents or links via references.                   |
| **Query Language**     | SQL (Structured Query Language).                          | Varied; depends on the database (e.g., MongoDB Query Language, Cassandra Query Language). |
| **Performance**        | Optimized for complex queries and transactions.           | Optimized for high-speed, large-scale, and distributed operations.                        |
| **Examples**           | MySQL, PostgreSQL, Oracle, Microsoft SQL Server.          | MongoDB, DynamoDB, Cassandra, Redis, Couchbase.                                           |
| **ACID Compliance**    | Fully ACID-compliant for transactions.                    | Often eventual consistency (some support ACID at the expense of performance).             |
| **Flexibility**        | Rigid structure; changes to schema are complex.           | Highly flexible; adapts easily to changes in data structure.                              |
| **Data Size Handling** | Suitable for moderate to large datasets.                  | Ideal for large-scale, distributed datasets.                                              |
| **Indexing**           | Supports indexing for faster queries.                     | Supports indexing but varies based on database type.                                      |

### 5 reasons to use MongoDB with Node.js - 

- Native JSON support
  - MongoDB stores data in a JSON-like format, which gives a Node.js application an advantage for fewer data transformation and processing operations which makes applications performant. 
- Asynchronous Compatibility 
  - MongoDB's architecture is non-blocking, which perfectly aligns with Node.js non-blocking event driven architecture. 
- Flexible Schemas
  - MongoDB schemaless design allows applications to use Dynamic data-structures, and quickly adapt changes in DBstructure 
- High Scalability
  - MongoDB's sharding and horizontal scaling capabilities pair well with Node.js for handling large-scale applications.
- Integration with Tools 
  - Libraries like Mongoose make data modeling, data querying, and retrieving seamless in applications where Node.js and MongoDB are used. 

## Lecture 3 - Intro to MongoDB

- practical : Installed Mongo shell : `mongosh`

**MongoDB** is a popular open-source NoSQL database that stores data in a flexible, document-oriented format. It is designed to handle large-scale, high-performance applications while offering scalability, flexibility, and ease of use.

### What does the term Mongo mean?
The term "Mongo" in MongoDB is derived from the word "humongous", which reflects the database's ability to handle large volumes of data. MongoDB is designed to manage massive datasets and scale horizontally, making it suitable for modern applications that require handling extensive amounts of information efficiently.


### Key Features of MongoDB

1. **Document-Oriented**: 
   - Stores data in JSON-like BSON (Binary JSON) documents, allowing for hierarchical data storage and flexible schemas.

2. **Schema-Less**:
   - No predefined schema is required, enabling developers to store data with varying structures.

3. **Scalability**:
   - Supports horizontal scaling through sharding, making it suitable for applications with large datasets and high traffic.

4. **Rich Query Language**:
   - Offers a powerful query language (MQL) to perform CRUD operations, aggregations, and more.

5. **Indexing**:
   - Provides efficient indexing to enhance query performance.

6. **Replication**:
   - Ensures high availability and fault tolerance through replica sets.

### Use Cases of MongoDB

- Real-time analytics and big data applications.
- Content management systems (CMS) and blogs.
- IoT and sensor data storage.
- E-commerce platforms and product catalogs.
- Mobile and web applications with dynamic data requirements.

### Popular Integrations

MongoDB integrates seamlessly with modern programming languages and frameworks like:
- Node.js
- Python (Django, Flask)
- Java (Spring)
- Express.js (via Mongoose)

### Why Use MongoDB?

MongoDB’s flexible data model, scalability, and rich feature set make it an excellent choice for modern, high-performance applications that require handling unstructured or semi-structured data efficiently.

## Lecture 4 - Mongosh Under the Hood 

**Practical Exploration About Mongosh using VScode and a terminal :-**
### what is mongosh - 
Mongosh (MongoDB shell) is a javascript and Node.js repl command line tool for querying, managing and administering MongoDB server - whether they ate local self hosted or on MongoDb Atlas. it replaces the legacy `mongo` shell can run standalone in our terminals.

- it has cli functions/commands like `db`, `show`, `use`, `cls`, `help`, `exit` to interact with mongoDB databases.
- Its is very similar to node.js repl when we run it terminal using `mongosh --nodb`
- mongosh repl started using `mongosh --nodb` command has its node.js which comes with itself when we install mongosh
- mongosh repl can execute almost every node.js code and js file just how the node.js repl dose
- Experimented with: 
  - writing an express server boilerplate code in mongosh shell using `.editor` command and ran that server 
  - ran a js code file using mongosh --nodb command to see weather its print the correct output or not, and that worked just like node.js 

## Lecture 5 - Connecting with a MongoDB server using different clients: (integrated terminals, MongoDB Compass, MongoDB VScode extension) 

Explored different types clients we can connect with A MongoDB server:  
- MongoDb Compass : A GUI Application which uses mongo-shell behind the scene to connect with a running instance of MongoDB server.
- MongoDN VScode Extension : Client connecter provided the by VS code, it provides the options to connect with a running instance of MongoDB server using local hosts IP address or connection string.
- Command line Terminals : By using the `mongosh` command, we can connect with MongoDB servers. it finds a running MongoDB server and connects with it and shares the connection status in the terminal. 

## Lecture 6 - Connection, Database, Collections and Documents on MongoDB server.

**Connection :-**
A connection is an active TCP/TSL channel which authenticates and quires form our application, `mongosh`, MongoDB compass to a Mongodb server.

**Database :-**
A Database is a logical namespace which can hold one or more collections of documents and isolated files/permissions on disk. a mongodb connection by default consists DBs like `admin`, `config` and `local` which created on the first right.  

**Collections :-**
Collections are the named group of documents. they lives in side a database. the schemas are flexible (documents don't have to share exact keys). 

**Documents :-**
Documents are the basic units of data stored on the disk as BSON (Binary JSON with some extra fields like `Objectid`). it holds filed-value pairs, has a primary key named `_id` and has the fixed BSON Size limit of 16 MBs.

## Lecture 7, 8 - Create and Read operation in MongoDB 

- at first connected MongoDB compass, MongoDB VScode extension for visualizing the database and mongosh CLI client to add documents to the database
- for connecting the MongoDB server with WSL environment CLI client, installed the mongosh shell for WSL unbuntu
- learned about how to create and use Databases in Mongodb server using `use <dbname>` command 
- learned about how to create collections in Databases using `db.<collectionName>` command 
- learned about how to create documents in a collection using `db.<collectionName>.insertOne({data object})` command 
- learned about how to create multiple documents at once in a collection using `db.<collectionName>.insertMany([{data objects, ...}])` command 

- Learned about how to find documents using the `db.collectionName.find()` method
- Learned about how to find documents using configurations for filtering in `find` methods. 
- Learned about different filtering operators such as `$gt`, `$gte`, `$lt`, `$lte`, which we can pass inside the `find` method as config object options to find some specific data fields from the DB. 

## Lecture 9 - Inspecting database network request calls using Wireshark 

Inspected the database network calls, such as `TCP` and `Mongo` request, and their responses in Wireshark to check which kind of requests or responses the database server and the client exchange while performing database operations. 

## Lecture 11 - Update operation in MongoDB

- Learned about how to update certain documents in the DB using the `.updateOne()` and `.updateMany()` methods. 
- Also learned about how to completely replace a certain filed in a document in the DB using the `.replaceOne()` method. 

## Lecture 12 - Delete operation in MongoDB

- Learned about how to delete a certain field in a document using `updateOne` and the `$unset` operator in MongoDB.  syntax - `db.collectionName.updateOne({_id: ObjectId('*object-id-string*'), {<deleteFiledName name goes here>: ''}})`
- Learned about how to delete a certain document in a collection in MongoDB using the `.deleteOne()` method. 
- Learned about how to delete a whole collection from the DB using the `db.collectionName.drop()` method. 
- Learned about how to delete a complete database using the `db.dropDatabase()` method. 

## Lecture 13, 14, 15, 16 - Data types in MongoDB
- **Objectid data type :**
  In Mongodb `ObjectId` is a 12 bytes BSON datatype used as primary key for uniquely identify a document within a certain collection. 
  when we insert a document in a collection without providing an `_id` filed, MongoDb automatically generates a random `ObjectId` for that filed. it represented as 24 characters long hexadecimal string. 
 
- **Chart of All DataTypes in MongoDB :**

| **Data Type**                  | **Description**                                | **Example**                                 |
| ------------------------------ | ---------------------------------------------- | ------------------------------------------- |
| **ObjectId**                   | A unique identifier for documents              | `ObjectId()`                                |
| **Number (Int32)**             | Stores integer values                          | `NumberInt(42)`                             |
| **Number (Int64) (Long)**      | Stores 64-bit integer values                   | `NumberLong("9223372036854775807")`         |
| **Double**                     | Stores floating-point numbers                  | `NumberDouble(3.14)`                        |
| **Decimal128**                 | Stores high-precision decimal values           | `NumberDecimal("123.4567890123456789")`     |
| **String**                     | Stores text data                               | `"Hello, World!"`                           |
| **Boolean**                    | Stores true or false values                    | `true`, `false`                             |
| **Date**                       | Stores date and time values                    | `new Date()`                                |
| **Array**                      | Stores an array of values                      | `[1, 2, 3, "text"]`                         |
| **Embedded Document (Object)** | Stores nested documents                        | `{ "key": "value" }`                        |
| **Null**                       | Represents a null value                        | `null`                                      |
| **Regular Expression**         | Stores regex patterns                          | `/pattern/i`                                |
| **Timestamp**                  | Stores timestamp values                        | `Timestamp()`                               |
| **Binary Data**                | Stores binary data, such as images or files    | `BinData(0, "data")`                        |
| **Code**                       | Stores JavaScript code                         | `Code("function() { return 42; }")`         |
| **Code (Scoped)**              | Stores JavaScript code with a scope            | `Code("function() { return x; }", {x: 42})` |
| **Min Key**                    | Represents the smallest possible value in BSON | `MinKey()`                                  |
| **Max Key**                    | Represents the largest possible value in BSON  | `MaxKey()`                                  |

- **Chart for BSON types of All DataTypes in MongoDB :**
  
| **Type**                | **Alias**             | **Numeric Code** |
| ----------------------- | --------------------- | ---------------- |
| Double                  | `double`              | 1                |
| String                  | `string`              | 2                |
| Object                  | `object`              | 3                |
| Array                   | `array`               | 4                |
| Binary Data             | `binData`             | 5                |
| Undefined (deprecated)  | `undefined`           | 6                |
| ObjectId                | `objectId`            | 7                |
| Boolean                 | `bool`                | 8                |
| Date                    | `date`                | 9                |
| Null                    | `null`                | 10               |
| Regular Expression      | `regex`               | 11               |
| JavaScript              | `javascript`          | 13               |
| Symbol (deprecated)     | `symbol`              | 14               |
| JavaScript (with scope) | `javascriptWithScope` | 15               |
| 32-bit Integer          | `int`                 | 16               |
| Timestamp               | `timestamp`           | 17               |
| 64-bit Integer          | `long`                | 18               |
| Decimal128              | `decimal`             | 19               |
| Min Key                 | `minKey`              | -1               |
| Max Key                 | `maxKey`              | 127              |

- Learned about how to query data from the DB using its BSON type strings or BSON type Numeric codes using the `$type` operator . 
- 
  **syntax**: - 
  ```javascript
  db.collectionName.find({filedType: {$type: "regex"}})

  // Similarly, we can use BSON-type numeric code for retrieving the specific type of data. 
  db.collectionName.find({filedType: {$type: 11}}) // it finds the key with `regex` data type. 
  ```

## Lecture 17 - Inspecting where the MongoDB server actually stores the data 

- The MongoDB server stores its initial and next added data inside our `C:/data/db` folder. 
- When we run this command, `mongod --dbpath="C:/data/db"` It starts the MongoDB server, and all the data which will be added eventually by the user or developer, will be stored in this location in compressed binary format. 
- We can start the MongoDB server by only typing the `mongod` command By default, it stores the data in the `C:/data/db` folder. And with the help of the `--dbpath` flag, we can customize the location to store the data.  

## Lecture 18, 19 - Changing MongoDB server's default behavior using the mongod.cfg file

- Learned about how to set custom folder paths in `mongodb.cfg` file for the MongoDB server to store data.
- Learned about how to set custom IPv4 or IPv6 addresses and ports in `mongodb.cfg` file for our server to run on them.
- Customized the `IPv6` address and port configurations in the `mongodb.cfg` file to have a dynamic IPv6 address for our MongoDB server, so we can access it across the world using any device and a simple terminal where `mongoshell` is installed.   
- Ran the MongoDB server using that dynamic IPv6 address, and accessed it using a normal Android phone and using an app, `Termux`, where we can use the terminal. 
- In that `Termux` terminal app, installed `mongoshell` and accessed the dynamically running MongoDB server, and performed some basic operations to ensure that our MongoDB server is accessible across the world from any client device, from any IP address.  

## Lecture 20, 21 - Running mongosh scripts/commands from js files, MongoDB playground exploration

- we can type all mongodb CURD operations scripts/commands as normal JS code in js files 
- for executing that db code, we can simply run the command - `mongosh <js file name>` followed by the js file name where we have written DB code. 
- learned about another method of creating a collection inside a db - `db.getCollection('collectionName').insert({document object})` 
- explored MongoDB playgrounds for testing and playing with Databases

## Lecture 22, 23 - MongoDB drivers for Node.js and Full CURD operation with Node.js drivers 

### **Practical Learnings :**
- Installed and setup the official MongoDB driver npm package for Node.js. 
- Created a client using the method `new MongoClient('connection string')`. 
- Learned about how to list all databases on the server using - `client.db().admin().listDatabases()`
- Learned about how to create and switch databases on the server using the `client.db('dbName')` method. 
- Learned about how to create and switch collections in a DB using the `db.collection('collectionName')` method.
- Learned about how to find documents in a collection using the `collection.find()` and `collection.find({filter})` methods.  
- Learned about how to create new documents inside a collection using `collection.insertOne()` and `collection.insertMany()` methods. 
- updating docs 
- Learned about how to delete documents inside a collection using `collection.deleteOne()` and `collection.deleteMany()` methods.  
- Learned about how to update and replace documents inside a collection using the `collection.updateOne()`, `collection.updateMany()` and `collection.replaceOne()` methods. 
- Learned about how to delete collections from the DB using the `collection.drop()` method. 
- Learned about how to delete Databases from the server using the `db.dropDatabase()` method. 

## Lecture 24, 25, 26 - Cursor in MongoDB

- A **MongoDB cursor** is a result set of a query. Instead of returning all matched documents at once, which can overwhelm the application performance, storage, or network bandwidth, the cursor sends data in manageable batches. 
- In `mongosh` (a Mongo Shell), when we query the database without assigning its result to a variable, it automatically fetches the first 20 documents of the query and prints an iterator variable at the last. Translate to the next 20 results. 
- A cursor has a default batch size of 101 fetched documents (or 16 MiB). When the server or client has done reading all 101 document results, or the document results are exhausted, the cursor automatically fetches the next batch of results using a `getMore` command. 
- We can customize the results that should be fetched using various data manipulation methods, which are available on a cursor, such as skip(), .limit(), .sort(), .map(), .find(), .hasNext(), .next(), .foreach(), .toArray(), .close(). These methods make our work so much easier as a developer and help to make our code maintainable and scalable. 

- Did practical database query operations and data manipulations using various methods available on Cursor. - 
  - .skip(), 
  - .limit(), 
  - .sort(), 
  - .map(), 
  - .find(), 
  - .hasNext(), 
  - .next(), 
  - .foreach(), 
  - .toArray(), 
  - .close(). 


- **Batch sizing in Cursor :**
  - MongoDB cursor sends data in a default batch size, which is either 16 MiB or, if the documents are small in size, then it will be 101 documents per batch. 
  - With the help of a built-in utility on the MongoDB cursor `cursor.batchSize(number)` method, we can customize the batch size for document retrievals. 
  - If the per-document size is particularly smaller, then we can increase the batch size from 101 to a higher number. Or, if the documents stored on the DB are bigger in size, then we can to decrease the default batch size from 101 documents to a lesser number. 

## Lecture 27 - Projection in MongoDB
**Projection** in MongoDB is a process of data transformation, which we can do on read query on the DB.
its the process of returning some specific data fields of documents in the DB instead of sending full documents after a read query. 
it helps to scale the server and DB performance by reducing DB response time and network bandwidth. 

- **syntax :**
  
```javascript
// in normal db queries we can send projection document as second argument 
db.users.find({status: 'active'}, {password: 1, security_key: 1, _id: 0})

// in deriver queries such as mongodb (diver for node.js) it requires the document name 'projection'  
const db = client.db('usersDB');
const collection = db.collection('users');
const data = await collection.find(
  {status: 'active'},
  {projection: {password: 1, security_key: 1, _id: 0}}
)
```

## Lecture 28 - Limitations and Thresholds of MongoDB

### 1. Document Size Limits
- **Maximum Document Size**: 16MB (BSON format)
  - Affects: Single document storage, embedded arrays/objects
  - Exception: GridFS for larger files

- **Maximum Array Elements**: ~4,000,000 (practical limit)
- **Maximum Nesting Depth**: 100 levels

### 2. BSON Data Types
- **String**: 16MB maximum
- **Binary Data**: 16MB (use GridFS for larger)
- **Number Precision**: 
  - 64-bit for integers (Long)
  - 64-bit IEEE 754 for doubles

### 3. Indexing Limits
| Limit Type                     | Value      |
| ------------------------------ | ---------- |
| Indexes per Collection         | 64         |
| Index Key Length               | 1024 bytes |
| Compound Index Fields          | 32 fields  |
| Text Index Fields per Document | 1          |
| Sharded Cluster Index Key Size | 512 bytes  |

### 4. Sharding Limits
- **Shard Key**: 
  - Immutable after creation
  - Maximum size: 512 bytes
- **Maximum Shards**: 1024
- **Chunk Size**: 1MB-1024MB (default 64MB)

### 5. Replication Limits
- **Replica Set Members**: 
  - Maximum 50 members
  - Maximum 7 voting members
- **Oplog Size**: 
  - Minimum 990MB (default for 64-bit systems: 5% disk space)

### 6. Query Limitations
| Operation                   | Limit                |
| --------------------------- | -------------------- |
| Result Set Size             | 32MB per query       |
| Sort Memory                 | 32MB (without index) |
| Aggregation Pipeline Stages | 100 stages           |
| Aggregation Memory          | 100MB per stage      |

### 7. Connection Limits
| Deployment Type         | Default Connection Limit |
| ----------------------- | ------------------------ |
| MongoDB Atlas           | 500 connections/server   |
| Self-Managed Community  | 16,000 connections       |
| Self-Managed Enterprise | 125,000 connections      |

### 8. Write Operations
- **Atomicity**: Single document level
- **Write Throughput**: ~100,000 ops/sec per shard
- **Bulk Write Batch Size**: 100,000 operations

### 9. Database/Collection Limits
| Entity           | Limit                         |
| ---------------- | ----------------------------- |
| Databases        | 40 (Atlas limit per project)  |
| Collections      | 1000 per database (namespace) |
| Namespace Length | 123 bytes (db.collection)     |

### 10. Security Limits
- **Authentication**:
  - 16MB user name limit (LDAP)
  - 250 roles per user
- **X.509 Certificates**:
  - 25 attributes per certificate

### 11. MongoDB Atlas Specific
- **Document Storage**: 512MB per document
- **Free Tier**: 
  - 512MB storage
  - Shared RAM
- **Backups**: 2 days retention (free tier)

### Important Notes
1. Most limits are configurable (except fundamental BSON/document limits)
2. Workarounds exist for many limits (e.g., GridFS for large files)
3. Monitor with `db.serverStatus()` and `currentOp`

## Lecture 29 - Mongodb setup in VFS App

- Installed mongodb driver in backend directory, created a new `MongoClient` for our backend application.
- Doing the DB connection in a separate file and in a `connectDB()` function. the `connectDB()` function returns the `db` object.
- Connecting with the Database using `connectDB()` function and assigning the `db` object on `req.db` using a global middleware so every next route and route handler can assess and interact with the Database. 

## Lecture 30 - Database integrations in user routes 
- in previous logic, for checking the user is logged in or not, we were getting the user's id in `req.cookies`, and then we were finding the user in `usersData.json` file. 
- Removed the code of finding the user in `usersData.json` file and integrated DB queries to search user in Database.
- on `user/register` route we were getting the `username`, `email` and `password` from the `req.body` and adding a json object in `userData.json` and then similarly, we were creating a `rootDir` for the newly registered user in `dirsData.json` file. this all operations was manual node.js logic.
- replaced that logic to insert newly registered user and its root directory metadata in the Database, in `users` and `directories` collections.
- In `user/login` route, we were finding the user in `usersData.json` file, Removed the code of finding the user in `usersData.json` file and integrated DB queries to search user in Database.

## Lecture 31 - Database integrations in directory routes 
- We were using directories' data from a JSON file to get, post, and update the data (the metadata about directories of users).
- Replaced the logic of writing directories metadata into physical JSON files with MongoDB queries. 
- Integrated MongoDB database and queries in:
- directories GET route
- directories POST route
- directories PATCH route
- 
## Lecture 32 - Database integrations in files routes

- We were using Files data form a `fileDb.json` file to get all files data to do CURD operations on the server and the UI.
- - Replaced the logic of writing files metadata into physical JSON files with MongoDB queries. 
- Integrated MongoDB database and queries in:
- Files GET route
- Files POST route
- Files PATCH route
- Files DELETE route

## Lecture 33, 34 - Implementing Recursive directory Delete functionality in Directory Delete route

- Learned about the `$in` operator in MongoDB to perform bulk operations on the MongoDB server data.
- Implemented Recursive directory Delete functionality in `/directory` `DELETE` route. 
  - **Rough Approach:-**
    - Getting the directory from the `req.prams.dirID`;
    - passing the dirID in a `removeChildItems(dirID)` function (Recursive nested contents delete util function).
    - the `removeChildItems(dirID)` function will find the directory to delete first
    - then it will compare the directory's `userID` filed with user's `userID` to validate: if the user belongs to that directory or not. if user is valid owner of the directory then go ahead; or return `401 unauthorized error`. 
    - then `removeChildItems()` function will find all child files and child directories of that directory
    - then it will add all file `ids` in to a global `filesToDelete` array;
    - then it will add the directory's `ids` to another global `dirsToDelete` array
    - and for the child directories for the directory, the function will call it self in its definition, and now it will pass all child directories's ids `removeChildItems(dirID)` function call, making it a recursion. 
    - at the end of this function we have `filesToDelete` and `dirsToDelete` arrays with all ids of nested files and folders for final deleteMany operations. 
    - finally performing bulk delete operation using `$in` operator to delete all child files and folders, including the parent directory itself. 

## Lecture 35, 36 -

- **Enhanced the logic of the request params validator using `ObjectId.isValid()` functions** 
- **Enhanced the logic of user registration and its root directory creation:**
- We were making 3 DB calls in the user registration route:
  - first for Creating a user and getting its user ID,
  - second for Creating the user's root directory
  - and third for Setting the user's user ID in to root directory for linking the user document and with root directory document

- With the help of the `new ObjectId()` utility of MongoDB, we are just making two DB calls:
  - first for For making user document using the created userID as user's id instead of generating a default userID by MongoDB, 
  - second For creating the root directory of that user, using that same userID to link the user's document and the root directory document.

## Lecture 37, 38 - Ordered Inserts in MongoDB 

- While Inserting multiple documents in a Mongodb collection, if an error occurs while inserting a document such as duplicate or invalid content, the operation will be stopped from that document and the insert operations for next documents will be skipped after it. 

To prevent this we can pass a config object: `{ordered: false}` with the documents to be inserted. it's true by default. by changing it to false, the insert operation will not stop on any occurred error and will insert next documents in the insert list. 

- **syntax:**
  ```javascript
  const db = client.db('dbname');
  const collection = db.collection('collectionName');

  await collection.insertMany([
    {name: 'userName', _id: 'abc'},
    {name: 'userName', _id: 'duplicate id'}, // this will through an error, but next docs will be inserted
    {name: 'userName', _id: 'abc'},
  ], {ordered: false})
  ```

## Lecture 39, 40 - 

- Learned about `upsert` in Mongodb: when we use `{upsert: true}` config object with a update operation, and if the document to be updated is not exists in the DB, then the `{upsert: true}` flag will create the document in the db and st he same time it will update it with new fields. 
  - **Syntax:-**
  ```javascript
  db.collection.updateOne({name: 'userName', {$set: {age: 22}}}, {upsert: true});
  ```

- Learned about how to run DB commands in Node.js driver, and mongoshell using the methods `db.command() (method for Node.js driver)` and `db.runCommand() (method for mongoshell)`  
- quickly gone through general DB commands, general collections commands, CURD operations on documents commands and got the overview of commands for advance database management operations such as : 
  - commands for database indexing    
  - commands for Sharding
  - commands for Replication
  - commands for Server performance & monitoring 
  - commands for security and access control
  - commands for logging and debugging  
- collected all common commands for this all operations in a MD file to use as notes.    

## Lecture 41 - Operators in MongoDB 
- Learned about other most common and most known MongoDB operators worth knowing as a backend developer. 
- There are different kinds of MongoDB operators, such as `update operators`, `query operators`, and `aggregation operators`. 
- Collected a list of the most common and must-know MongoDB operators with their short description in a Markdown file to use as notes in future.

## Lecture 42, 43 - Schema and Schema validation in MongoDB.
- Learned about what is a **Schema**: A schema is a strict structure of a document, we add in a database. 
- Explored the concept of schema validation in MongoDB by going through the `Schema Analyze` and `Schema Validation` tabs of MongoDB Compass application. We can also visualize the schema of our documents in MongoDB using the MongoDB VS Code extension, by tapping on an individual document and tapping over its schema field.
- We can visualize and analyze the types of each field inside a document using a VS Code extension and a MongoDB application.  
   
## Lecture 44 - Creating collections with validation enabled 
- Learned about two different methods of creating an empty collection inside a database. 
  - 1. using db.createCollection('collectionName') method
  - 2. using db.command({create: 'collectionName'}) method (for mongodb nodejs driver)/db.runCommand({create: 'collectionName'}) method (for mongodb shell)
  - **With these two different methods of creating an empty collection in a database, learned about how to enable schema validation for the same collections in both methods : -**
  - **Syntax for Creating empty collections with schema validation enabled -**
    ```javascript
    // 1st using db.createCollection('collectionName') method 
    await db.createCollection('users', {
      validator: {
        name: { $type: 'string' },
        age: { $type: 'int', $gte: 18, $lte: 80 },
        occupation: { $type: 'string' },
        interests: { $type: 'array' },
      }
    });

    // 2end using db.command({create: 'collectionName'}) method (for mongodb nodejs driver)
    await db.command({
      collMod: 'users',
      validator: {
        name: { $type: 'string' },
        age: { $type: 'int', $gte: 18, $lte: 80 },
        occupation: { $type: 'string' },
        interests: { $type: 'array' },
      }
    })
    ``` 

## Lecture 45 - Adding JSON Schema Validation
- Learned about how to add JSON key JSON schema validation to MongoDB collections using three different methods:
1. Using MongoDB Compass GUI
2. Using mongo shell
3. Using MongoDB Node.js Driver

- **Using MongoDB Compass GUI :-**
  Using MongoDB Compass GUI and its Validation tab, we can write custom JSON schema validation rules in the form of a JSON object.

- **Using mongo shell :-**
  For adding JSON schema validation in MongoDB shell, we can use the `db.runCommand`. In this method, we pass an object with fields called `collMod` and `validator`, and in the `validator` field, we can manually write or paste a custom JSON object for JSON schema validation.

- **Using MongoDB Node.js Driver :**
  For adding JSON schema validation using the Node.js driver, we can use the `db.command` method. The syntax is almost the same as the `db.runCommand` method in mongo shell, except the method names. 

  **Syntax :**
   ```bash
    bash

    test> db.runCommand({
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
    ```

    ```javascript
    Node.js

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
    ```

## Lecture 46 - Validation actions and validation levels in MongoDB collections 
- **Validation Actions -** 
  There are two types of validation actions you can set for MongoDB collections:
1. `validation action: Error`    
   **What it do -**
   When we set schema validation rules for our database collections, and if we try to insert invalid documents in collections, the validation action error will throw an error on invalid document inserts. It will print the error in the console/in the log file, and it will stop the next insertion operations. 
2. `validation action: warning`   
  **What it do -**
  On validation action waring, if we try to insert invalid documents inside our database collection, this option will not throw any error in the console or stop the insertion operation either. It will write the error in the log file and continue the next insertion of documents whether they are valid or invalid.  

- **Validation Levels -**
  There are three types of validation levels we can set for a MongoDB collection.  
1. `Validation level: strict (default)`   
 In validation level strict, the database will compare every inserted document against the JSON schema validation rules. It will never allow us to update existing documents inside the database, and it will also never allow us to update any kind of document inside the database, whether it's valid or invalid document. 

2. `Validation level: moderate`.    
 In validation level moderate, the database will match the validation schema against every inserted document, and it will never allow us to update valid existing documents inside databases. But it will allow us to update previous (legacy) invalid documents inside our database. 
  
3. `Validation level: off`  
 In validation level off, the databases will never compare the inserted document with the JSON schema we have set. And it will insert all kinds of documents in collections, whether they are valid or invalid. 

- **Syntax to add validation levels and validation action configurations in JSON schema validations :-**
```javascript
    Node.js
    
    await db.command({
      collMod: 'collectionName',
      validator: {
        $jsonSchema: {
          // ... validation rules
        }
      },
      validationAction: 'warn', // default 'error',
      validationLevel: 'moderate', // other options - 'strict' (default), 'off'
    })
```

## Lecture 47 - Querying invalid documents against json schema from a collection
Unlike having a straightforward commands for querying multiple documents from a DB collection, we have commands like `db.find/findOne` or `collection.find/findOne`, MongoDB does not provide a straightforward command for querying documents from a collection which never satisfies the JSON schema validation rules. 

For querying invalid documents from a collection, we can use a custom shell command and Node.js driver query - 
- **Node.js driver Query -**
```javascript
node.js

const schema = db.listCollections[0].options.validator;
const invalidDocs = await collection.find({$nor: [schema]}).toArray();
console.log(invalidDocs) // array of all invalid docs
```

```bash
bash

db.collectionName.find({$nor: [db.getCollectionInfos[0].options.validator]})
// returns the array of all invalid docs
```

## Lecture 48, 49 - Added JSON schema validation in Storage App project

- Added JSON schema validations for our Virtual File System App project's Database collections. 
- used a dedicated `config` folder and `setup.js` file for writing schema validation code, and kept that folder out of `src` folder so that, the schema validation code could not run on every server restarts while development. 
- added scheme validation for `users`, `directories` and `files` collections using `db.command()` method.
- handled database specific errors on server side code, and client side code.

## Lecture 50 - Transactions In Mongodb
- Learned About Transactions in MongoDB.
  
**What is a Transaction? :-**   
A **transaction** in a database is a sequence of write operations performed as a single unit of work. Transactions ensure **ACID (Atomicity, Consistency, Isolation, and Durability) properties**, which are essential for maintaining data integrity.

### **How Transactions Work in Databases? :-**

1. A transaction starts when an **INSERT, UPDATE, or DELETE** operation is initiated.
2. All operations inside the transaction are executed.
3. If all operations succeed, the transaction is **committed**.
4. If any operation fails, the transaction is **rolled back**, and no changes are applied.

## Lecture 51 -Implemented Transactions in our Storage App

- In `/user/register` route, we were registering the user with creating his user Metadata entry in `users DB collection` and, creating his root directory Metadata entry in `directories DB collection`.
- both write operations were running individually, if one of them failed and one succeeded to add the data in DB, we might end up with having inconsistent data in our DB. 
- for solving that problem implemented Transactions and made the both write operations work as single unit of work, both successful write operations will add the data in the DB, if one of them failed, we'll roll back.
- Implemented Transactions in `/register` route using `client.startSession()`, `session.startTransaction()`, `session.commitTransaction()` and `session.abortTransaction()` methods. 

## Lecture 52 - ACID properties of a Database Transaction

ACID stands for **Atomicity, Consistency, Isolation and Durability**
- Atomicity: a database transaction works as individual uint of work, it either completes fully or rolled back completely. 
- Consistency: the Database should be in valid state, after a Completed transaction. maintaining the consistency in Data.
- Isolation: Different Transactions should work independently, avoiding inferences and maintaining the correctness in Data.
- Durability: after a successful transaction the Data should remain permanent, even in the case of system failures.

## Lecture 53, 54 - 
- Learned and explored about the major Differences between **Relational and Non-Relational Databases**, what are their advantages and disadvantages 
- Collected an MD file of detailed comparison to use as Notes
- Learned about the major Differences between **Referenced Documents and Embedded Documents**, what are their advantages and disadvantages, pros and cons. 
- Collected an MD file of detailed comparison to use as Notes

## Lecture 55 - Relations between documents
- Learned and explored about Relations between documents such as:
  - One to One (1:1)
  - One to Many (1:M)
  - Many to Many (M:N)
- Learned them through different examples 
- collected and MD file of detailed descriptions and examples

## Lecture 56 - Backup and Restore using `mongodump` & `mongorestore`
- First, installed MongoDB Command line tools using the official MongoDB Cli tools download link. 
- When we download the MongoDB CLI tools using an MSI installer from their official website, all CLI tools and the EXE file get downloaded in this location - "C:/Program Files/MongoDB/Tools/<version>/bin/"
- Added that path in system environment variables so we can use their executable file names to run them from terminals 

- **Learned About how to : -**
1. Backup a full database to a backup storage ✅
2. backup a specific database form a running database server ✅
3. backup a specific collection form a running database server ✅
4. backup data in bson format ✅
5. backup data as an archive file ✅ 
6. backup data as an archive gzip file ✅ 
7. Performed all these backup operations using `mongodump` and flags like `--host`, `--port`, `--db`, `--collection`, `--archive`, `--gzip`, and `--out`. 


Restore - 
1. use the data in a backup folder to restore it one a running database server ✅
2. restore a specific database form a running database server ✅
3. restore a specific collection form a running database ✅
4. restore data which is in bson format ✅ 
5. restore data which is in an archive file ✅
6. restore data which is in an archive gzip file ✅
7. Performed all these restore operations using `mongorestore` and flags like `--host`, `--port`, `--db`, `--collection`, `--archive`, `--gzip`, and `--dir`. 

- Collected an MD file about detailed information on how to do different backup and restore operations and how to use different flags according to our requirements. 

## Lecture 57, 58 - MongoImport and MongoExport
- Learned about how to use the `mongoexport` command to export data from a MongoDB database in JSON or CSV format using different flags like `--type`, `--jsonArray`, `--query` and `--fields`. 
- Learned about how to use the `mongoimport` command to import data from JSON or CSV files using different flags like `--type`, `--jsonArray`, `--query` and `--fields`.
- Collected an MD file with detailed information on how to use the `mongoexport` and `mongoimport` commands efficiently according to our requirements, with different examples.  
  
- Learned a completely different concept of **when to use MongoExport and when to use mongodump for backing up our database data**. 
- Learned about disadvantages and advantages, pros and cons of `mongoexport` and `mongodump` for backing up our database data. 
- Collected an MD file of a detailed comparison to use it in the future as notes. 

## Lecture 59 - Authentication and Authorization in MongoDB
- Learned about so many things on how to do Authentication and Authorization in MongoDB
- **Concepts Learned practically: -**
  - starting a MongoDb server using authentication enabled using command `mongod --auth`
  - connecting to MongoDb server by providing user authentications in command:   
      `mongosh "mongodb://username:password@localhost:27017/authenticationDatabase"`    
      `mongosh -u <username> -p <password> --authenticationDatabase <dbname>`
  - creating a user in a database, and providing specific roles to that user using command -   
      ```
      db.createUser({
        user: 'username',
        pwd: 'password',
        roles: [
          {role: 'role-to-provide', db: 'db-to-provide-access'},
          // another role
        ]
      })
      ```  
  - log in into an authenticated Database using command -    
    `db.auth('username', 'password')` or `db.auth({user: 'username', pwd: 'password'})`
  - Listing connected and created users using commands -   
    - `db.getUsers()`
    - `db.getUser('username')`
    - `db.runCommand({connectionStatus: 1}).authInfo` 
  - updating an existing user, its roles, databases access in a database using command -    
    ```
      db.updateUser(
        'username'
        {
        roles: [
          {role: 'role-to-provide', db: 'db-to-provide-access'},
          // another role
        ]
        }
      )
      ``` 
  - deleting a user   
     `db.dropUser('username')`
  - log out a user
    `db.logout()`
- Learned about common roles of database users such as: -
  - `dbAdmin`
  - `readWrite`
  - `read`
  - `userAdmin`
  - `clusterAdmin`
  - `clusterManger`
  - `clusterMonitor`
  - `hostManger`
  - `readAnyDatabase`
  - `readWriteAnyDatabase`
  - `userAdminAnyDatabase`
  - `dbAdminAnyDatabase`
- Collected an MD file on detailed information about Authentication and Authorization in MongoDB, to use it as notes in future

## Lecture 60 - Enabled Authentication and Authorization in StorageApp MongoDB DataBase
- using administrator terminal window created a security key for mongodb server login using command -   
  `openssl rand -base64 756 > keyfile`
- that command generated a hashed aky in Mongodb server location
- added that keyfile path in `mongod.cfg` file just below the `security :` filed for enabling security authentication 
- connected with the mongoDB server, and created an admin user with `root` role and developer user with `dbAdmin` and `readWrite` role, using `db.createUser()` method. 
- connected with the mongoDB server using MongoDB Compass and created 2 connections, one for admin with admin's credentials and other for developer with developer's credentials. 
- edited the MongoDB connection string in StorageApp's Node.js server, so that the server can connect as developer using developer's credentials in Connection string, for developing the project further.

## Lecture 61 - Deploying MongoDB: MongoDB setup on AWS EC2 instance
- Using AWS and its free tier, launched a free AWS EC2 instance for deploying and setting up our MongoDB Database server for our Storage App.
- Generated a hashed key pair for logging in and launched an AWS EC2 instance using an SSH client. 
- Connected with the launched AWS EC2 instance using an SSH client with this command - 
  `shh -i <SSH login key file path> <AWS EC2 instance Public URL>`  
- After connecting the AWS EC2 instance and our local machine as an SSH client, done all these things - 
  - Installed MongoDB server on an EC2 instance. 
  - Started that MongoDB server as a service on an EC2 instance. 
  - Installed `mongosh`, the MongoDB shell client for connecting with the MongoDB server. 
  - Installed MongoDB command-line tools such as `mongodump`, `mongorestore`, `mongoimport`, and `mongoexport` for database migrations from our local machine to a public AWS EC2 server. 
- Edited the `mongodb.conf` file (which falls in the MongoDB installation location), and its `net: binIp:` filed to allow traffic from anywhere (0.0.0.0).
- Added an inbound security group traffic rule in an AWS EC2 server instance to allow public access to the server from anywhere in the world.
- Grabbed the public IP address of the running AWS EC2 instance and connected with its MongoDB server using the MongoDB Compass GUI client installed on my local machine.  

## Lecture 62 - Deploying MongoDB: Deploying Local MongoDB server Instance on AWS server
- backed up the application Data on local machine as archive gzip file using `mongodump` command and flags like `--archive=<folder path>`, and `--gzip`.
- made changes in mongodb.config file on AWS server's mongodb instance to enable replication and authentication on the database. 

  **Replication:**
  - added the `replication` filed and `replica_set_name=<replica-set-name>` to enable replication on the database.
  - initiated the replication of the database by calling `rs.status()` and `rs.initiate()` methods.
  - added the name of replica set in Connection strings of mongodb compass GUI and application's Node.js serve to test the database. 

  **Authentication:** 
  - generated a hashed keyfile to give in mongodb configuration file, in security filed.
  - changes the permissions of the file using `chown` and `chmod` commands.
  - set the path of the keyfile in in mongodb configuration file, in `security: keyFile` file


## Lecture 63, 64 - 
- Explored **MongoDB Atlas :**
  - created a free cluster 
  - connected with it using connections strings and explored some other options 
  - learned about how MongoDB Atlas manages server setup, replications, sharding, backup and restore, scaling and security behind the scene
  - MongoDB Atlas is an example of Managed Databases 
- **Managed Vs Self managed DataBases**
  - Learned and explored the major difference between Managed and Self managed DataBases, what are their advantages and disadvantages. when to use which options for out application
  - Collected an MD file on detailed information about Managed and Self managed DataBases, to use it as notes in future.