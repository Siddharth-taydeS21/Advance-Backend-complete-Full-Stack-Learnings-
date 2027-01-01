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