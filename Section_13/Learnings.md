## Lecture 01 - Intro to MVC Architecture
- Learned about **MVC Architecture**
  - It's a software design pattern which separates the application into three interconnected components. 
  - **Model**: is manages and stores the application's core business logic. 
  - **View**: It's the representation layer of the application. it renders view, user interface, and UI of the overall application. 
  - **Controller**: It acts as a mediator between the view and the model, which processes user requests from the view and updates the model according to user requests and queries. 
- Collected an MD File about the detailed information on MVC architecture to use in future as Notes. 
- Started a new to-do app project to learn more about Model-View-Controller architecture, where we are going to implement model, view, and controllers in the application logic.

## Lecture 02 - Implemented Controllers in To-do app mini project
- Created a `controllers` folder in the source folder of the To-do project and created a dedicated `todoControllers.js` file for moving the controller functions in that file.
- Moved all the route handler functions in the todoRoutes.js file to todoControllers.js file and imported just their names in the todoRoutes.js file.

## Lecture 03 - Implemented Views in To-do app mini project
- Created a dedicated `views` folder containing js files for Server-side-rendering logic. 
- Instead of sending json output from to-do route controllers, sending custom html prepared on the server using the data from the database. 
- sending css styles and javascript logic in the form of static files using middlewares like express.static('public') so that the rendered html output would have interactivity and functionality.
- implemented full CURD features on the View (UI), only using View/Server-side-rendering logic approach. 

## Lecture 04 - Intro to Mongoose 
Mongoose is a Object data modeling library for MongoDB which helps us to add schemas, validations, middleware hooks and helper queries on top of MongoDb Node.js driver.

- got an intro of mongoose library
- learned about how to connect with mongodb database using `mongoose.connect()` method
- learned about how to create collections in mongodb database using `mongoose.model()` method, and how to pass schema validation object as second argument. 
-  learned about how to insert a document in mongodb database using `model.insertOne()`/`model.create()` methods
-  

## Lecture 05 - Query Buffering in Mongoose 
- Learned about what is Query Buffering in Mongoose:   
  - **Query Buffering:**    
  its a builtin feature in Mongoose that ques the model operations such as `find()`, `insert()` or `update()` util the database connection with mongoose establishes.

  it lets us define and execute model operations immediately without waiting for `mongoose.connect()` to run and finish first.

- **How Query Buffering works:**   
  *Queuing operations:* when we try to run model operations while db is disconnected or connection is in the making, it holds the operations in an internal que rather that immediately failing.

  *Automatic Execution:* when the connection with the database is established, it flushes the que and runs the model operations one by one.

  *Timeout Limits:* By default mongoose ques the model queries for `10,000ms` (10 seconds) and waits fro the connection to be established. if it still cannot connect with the db, then it throws an error `Mongoose Error: Operation buffering timed out after 10000ms`.