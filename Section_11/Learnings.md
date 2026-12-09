## Lecture 1, 2 - Hello world in Express.js -

- Created a basic Http server using express js that sends Hello world response to the client 
- compared the difference between **Http server by HTTP module** vs **Http server by Express**.
- when we send response form the HTTP server it sends the response with default **'Content-type: 'text/txt'** response header; but when we send the response form Express server it sends the response with **'Content-type: 'text/html; charset=utf-8'** and a custom header - **'x-powered-by : Express'**.

## Lecture 3 - Middlewares in Express - 

- **Middleware functions** - Middle are the function which has access to every request and response on a certain route. they run before the request and response reaches the handler function. every middleware has access of next middleware or handler function as **next()** argument. 

- **next() argument** - it represents the next middleware or the handler on a particular route. we can pass the request to the next middleware by calling the next() without passing any argument. or we can invoke the any custom error handler middleware or Express's default error handling flow buy passing an error or any truthy value to the next() call. 

- **Request handler Middlewares** - they can only process the request and response objects. it always has the access of 3 or 2 params - 'req, res'/'req, res, next'. they invoke and get executed, one after one.

- **Error handler Middlewares** - an error handler middleware has access on **err** object. it only gets invoked on 2 conditions: 
    - when an error occurred on a certain or global route
    - when we explicitly pass error to the **next()** call
they can handle the error without the server crash and can end the response. 

## Lecture 4, 5 - 

- Handled multiple routes in Express server, such as `app.get`, `app.post`, `app.put`, and `app.delete` and used `Postman` as a client for sending different HTTP requests. 
- Difference between `url` and `routes`

## Lecture 6, 7, 8, 9 - 

- Adding global middlewares using the `app.use(handler callback)` method, which is used for registering middlewares globally or on specific route
- Adding route-specific middlewares using `app.use('/specific-route', handler_callback)` 
- Explored some default middlewares provided by Express.js, such as `express.json` and `express.static`. 
    - We use `express.json` to automatically parse the JSON data from incoming HTTP requests. 
    - We use `express.static()` to serve static files on the server. We give the exact folder name, such as `dist` or `public`, in the `express.static` call to tell the server where it needs to find the file to serve on the server. 
- Learned about how to serve files on the HTTP server in an optimized and fast way using `express.static` and `response.sendFile` methods. 

## Lecture 10 - 

- creating the file storage app backend using Express.js
- used express.json middleware for dir content serving along with readdir method
- used express.static middleware for files serving 
- used custom middleware for checking the query - "download" and set header using res.set method for downloads  

## Lecture 11, 12 -

- Added create, read, update, and delete functionalities in our mini storage app's Express backend
- Used different request and response headers like - Access-Control-Allow-Methods and Access-Control-Allow-Headers for accepting JSON data from the client.   
- Used different app routes for handling the operations like read, update, and delete. 
- For implementing update functionality on backend storage, use a 'PATCH' route along with native Node.js file system methods such as `fs.rename`.
- For implementing Delete functionality, used response header - `Content-Disposition-Attachment`. 
- For implementing create/update functionality, used a combination of a custom writable stream, along with the `pipe` method for handling automatic backpressure while writing/assembling the file on the server.

## Lecture 13, 14 - Understanding CORS Policy and Preflight request 

- **CORS** - It stands for Cross-Origin Resource Sharing Policy. It's the browser's security mechanism, which lets the server specify which different origins can access its resources. By default, the browser uses **SOP**, which stands for Same Origin Policy. It means that, by default, the browser will block fetch or XMLHttpRequest unless the client's origin matches the server's protocol, IP address/domain, and port. 

- **Preflight Requests** - Some requests, by default, do not trigger CORS preflight. Those requests are called **simple requests**. GET, POST, and HEAD methods Are the examples of simple requests. Clients connected with servers send the preflight requests for checking the allowed methods and headers by the server. For enabling preflight requests and OPTIONS requests, we can use the `cors` package, which automatically/dynamically allows all HTTP request methods which we define on our server side. It also dynamically allows the `request headers` which a client sends while accessing the resources of the server via fetch and XMLHttpRequests. 

## Lecture 15, 16, 17, 18, 20 - Adding Directory and nested Directories preview feature - 

- Implemented client-side routing using React Router DOM. Used the `useParam` hook.
- Implemented file operations in nested and multilevel nested directories. Used `react-router-dom` and its `useParams` hook effectively to know which folder or file the user is currently browsing. Sent that path of the user to the server with various HTTP requests, such as GET, POST, PATCH, and DELETE. On the server, for each HTTP request, a different operation is defined. 
- Implemented directory creation and directory deletion functionality in the root directory and multi-level nested directories.
- Understanding the file traversal vulnerability in our banking project and fixing it
- Separating different route handlers in different modules in a dedicated routes folder (refactor and separation of concerns)

## Lecture 21 - Creating a virtual file system (Previous project with a new and security-wise best and scalable approach)

- Handling POST route First :
    - getting the files with post method 
    - storing them only in storage folder (single source of truth)
    - storing files in storage directory while adding the metadata about the file in dedicated filesDB.json
- how we can file in storage dir & store the metadata about the file in filesDB.json :
    - making the new file name with `crypto.randomUUID` and preserving the uploaded file extension with `path.extname`. The new file name will be created using a `crypto.randomUUID` and the extension name of that file, and the file will be stored in the storage directory. 
    - adding the id, extension name, filename with extension and the size(optional) of in filesDB.json. - first reading it as text -> stringify -> push new data -> write it where it was with new data.
- Handling the get route : 
    - Destructure the unique file ID from the GET request URL
    - Looking for that ID in fileDB.json. 
    - response.sendFile('./storage/fileid+extName') -> fileID+file extension (from the storage dir)
- Handling the patch (rename) route  :
    - Accepting the id of the file which will be renamed, along with a query called "newName", where the user can send the new name of the file with the patch request
    - Extracting the old file ID from `request.params` and extracting the new file name from `request.query` 
    - Accessing the resource file entry from filesDB.json using the id param in req.params to rename it and After renaming, adding it with the new name, and writing it in the fileDB.json. 
- Handling the delete route  :
    - Destructuring the unique ID from delete request parameters 
    - Finding the resource file in the storage directory first using its unique ID and extension name 
    - Then, using that same unique ID, removing the file entry from filesDB.json 
  

## Lecture 23: Implementations - 

- defined directories schema in directoriesDB.json file with child files and directories
- In the directory DB.json schema, just providing the IDs of child files or folders. But when the user fetches it using a GET request on the directory route, the user will not only see the IDs of child files or folders in the root directory, It can see the full object of that file or that folder in the directory schema. 
- When the user sends or posts a file on the files route in (post request), by default, the file will be stored in the root directory until and unless the user sends a dedicated `parentDirID` request header in the POST request. 
- When the user uploads a file, it will be added in the storage directory, and the entry will be added in filesDB.json and directoriesDB.json. If the user deletes it, it will be removed from all three sources: storage, filesDB.json and directoriesDB.json.

## Lecture 24 - Integrated the Backed API on the frontend 

- Implemented full CURD functionality on the server side using Express Router. 
- Tested the directory GET, file GET, file UPLOAD/POST, file RENAME/PATCH, and file DELETE routes of the backend using Postman. 
- After testing all server routes, made changes in the front-end to integrate the backend API with our front-end. 
- Integrated the backend API on our frontend and refactored get, post, patch, delete, and directory get functionalities on the frontend side. 
  
## Lecture 25 - CURD Operation on Directories 

- Implemented direct creation functionality
  - on directory post - get dirname and parentDirID from req (on the server) 
  - created a post route in directory router. getting the `dirname` and `parentDirID` from request object 
  - creating new dir id, `files` array `directories` array and populating `dirName`, `parentDirID` programmatically 
  - getting the parent directory for updating the entry in parentDir's `directories` filed.
  - saving the updated dirs data in dirsDB.json file

  - added a custom logic in get directory route: in child directory filed of a directory, there will be not only ids of child directories, there will be the mete data about the child directories in response.
  - made changes in frontend to populate the directories data using directories array on frontend✅


- Implemented Review or open directory functionality.  
  - On directory open click: a URL will be generated on the front-end like this - /directory/dirid
  - on URL change, fetch call will be triggered for showing the directory's data on the front-end. Implemented this using React Router DOM and its `Link` tag and `useParams` hook.  

file upload functionality in nested Directory - 
  - On the post route in files handler router, the server is extracting the parent directory ID from a file's metadata in the request object. 
  -  uploaded files ID will be added in its parent directory's files filed in directoriesDB.json. 
  -  The fetch call will be triggered after this operation to show the real-time updates. 
  
## Lecture 26 - Adding rename and delete functionality for directories 

### Rename dir feature 
- Created a post route and route handler for handling directory renaming on the POST requests 
- Getting the directory ID from the request parameter and getting the new directory name as the request query from the client 
- Finding the directory from directories.db.json using the directory ID got from the client in the request parameter.
- Accessing the directory's new field and updating it with the new directory name got from request query 
- lastly, updating the directories DB JSON file using the `writeFile` method of the file system promises API.

### Delete dir feature (Recursive Directories delete feature)
- Getting the directory ID from the client and request parameters 
- Finding the directory data using directory ID, looping over it, and accessing its child files and child directories
- Passing the child directories in the same function call as a recursive call 
- At first, deleting the child file and directory from filesDB and physical storage 
- Deleting the directory's entry from its parent directory's .directories array 
- removing the empty directory from the directories data file 
- writing updated directories data physically in the file directoriesDB.json file. 

## Lecture 27 - REST API principles 

- **REST API:** - it stands for Representational State Transfer Application Programming Interface. 
### Principles to follow while implementing REST APIs in React : -
-  **Resource based:** - Each resource on the API, such as users or orders, should be identified as unique URIs (Uniform Resource Identifier )
  - **Stateless:** - Each request From the client, must contain all the data which is needed to process the response. 
  - **HTTP Methods:** - Follow the HTTP method rules strictly. 
  - **Representation of resources:** - A resource should be typically represented as JSON or XML. 
  - **Client server Architecture:** - Separation of concerns between the front-end (client) and the backend (server) 
  
  ## Best Practices for REST APIs

### 1. **Use Descriptive URIs**

- **Good:** `/users/1/orders`
- **Bad:** `/getUserOrders`

### 2. **Follow HTTP Standards**

- Use HTTP methods correctly for the desired operation (e.g., `GET` for retrieval, `POST` for creation).

### 3. **Version Your API**

- Include versioning in your URI to handle updates gracefully:
  ```
  /v1/users
  /v2/users
  ```

### 4. **Provide Clear Error Messages and Status Codes**

- Use meaningful HTTP status codes and error messages to aid debugging.
  - `200 OK`
  - `201 Created`
  - `400 Bad Request`
  - `401 Unauthorized`
  - `404 Not Found`
  - `500 Internal Server Error`

### 5. **Use Secure Authentication and Authorization**

- Implement secure methods such as **OAuth2** or **JWT (JSON Web Tokens)** to protect sensitive operations.

### 6. **Paginate Large Data Sets**

- When returning a large number of records, paginate the results to improve performance:
  ```
  GET /users?page=2&limit=50
  ```

### 7. **Rate Limiting**

- Protect your API from abuse by limiting the number of requests a client can make:
  ```
  429 Too Many Requests
  ```

### 8. **Cache Responses**

- Implement caching for frequently requested data to improve performance and reduce server load:
  - Use HTTP caching headers like `Cache-Control` and `ETag`.

## Lecture 28 - Error Handling in Express - 

- Added global error handler middleware at the start of our backend application's entry point to handle server-specific errors and to give proper response status codes and error messages to the client 
- Added validation checks for important variables in files and directory routes. If there will be any error, then sending the error and message with the proper error status code and error message to the client. 

## Lecture 29. 30 - File uploads using muter, upload progress - 

- added the basic setup of multer in isolated directories to check how they work under the hood. 
- Learned about how to configure `multer.diskStorage`, how to configure the upload `upload middleware`, and in our project.
- Learned about How to handle uploaded file inputs using the `upload.single` and `upload.fields` methods
- Getting the file data from the client in `multipart form data` format because `multer` only supports that. 
- Doing some basic manipulation on form data, adding some headers and extra keys-value pairs to it, and sending it using XHR requests to the server.
- XHR requests give us the ability to inspect the file size and the uploaded file-chunk size using some events like `progress`. With the help of that, we can show the upload progress on the UI. 
- Successfully integrated XHR (for get requests) on the client and Multer middleware on the backend. 

## Lecture 31 - Adding user registration functionality on the server 

### Post route for user registration - 
- created register form on `/register` route on client side, which gives all form filed's data on form submission.
- added buttons for register and login on main page.
- made a separate `userRoutes.js` file for user register and login operations.
- in the register form; getting `email`, `username`, `password`, from the client.
- made a separate `usersDB.json` file for all users metadata.
- first made dummy user schema  - `username`, `userID`, `email`, `password`, `roo_dir_id`;
- added a `userID` filed in `dirsDB.json` schema to know, which user owns which directory.
- made an object with username, email, password, added used_id and roo_dir_id programmatically using `crypto.randomUUID` utility.
- added the user meta data object in `usersDB.json`
- made a new directory metadata object with user's root dir id, user_id, name = `root-{use-email}`, files, child-dirs.

### Validation for user with same email - 
- before preparing user and directory metadata, checking if the a user with this email exists in the users DB or not; if yes returning error; else continuing the flow 
- setting success and error messages on the UI, on successful and failed registration.

## Lecture 32 - new UI for VFS project
### Features in new UI - 
- showing current directory name as header
- creating folder on button: in header there is a button for creating new folders; on click generating a popup for "create new folder" with `save` and `cancel` buttons and an input filed for folder name.
- uploading file on button; in header there is a button for uploading files in a certain folder; on click, classic file select window - then on upload done the file will be shown as list item in menu.
- when files are uploading the progress bar of uploaded file will be shown in list item. on upload complete the progress bar will be removed from the UI after a delay of 1 second.
- list item should be previewed on list item click
- download, rename, delete button are shown in mini context menu; there are a 3 dot icon for that context menu appearance.
- on `rename` button click, popup will appear with a input for new file/folder name, with `save` and `cancel` buttons.
- rename popup model hides on `esc` button and folder and files should be created on enter press with default name in input.
- implemented multiple file uploads with progress bar 
- when user wants to make a new folder and he types a name for it, and he presses the esc button, the change will persist and will be shown on next rename window popup, same with rename button. 

## Lecture 33 - Cookies in browser

- Learned about how to set cookies in a browser using `document.cookies` setter and getter functions. 
- Learned about how to set cookies in a browser with their expiry times using `maxAge` and `expires` fields followed by a semicolon after that cookie.  
- Learned about how to delete cookies using `maxAge` and `expires` fields. For deleting those cookies, we just need to set the `maxAge` or `expiry` field values to 0. 
- Learned about an important distinction: when we set both `maxAge` and `expires` fields in a single cookie, the `maxAge` field has more priority. The expiry value, we set to the `maxAge` field, will be applied to that cookie as expiry time. 
- Learned about how to set cookies on a specific path using the `path` field. The path value we set on the `path` field after a cookie, it means that cookie will only be shown in that particular path, and it will be accessible only in that particular path. 

## Lecture 34 - How to set Cookies from Server

- Learned about how to set `cookies` from the server in the backend. 
- Learned about how to access cookies sent from the client to the server in the backend. 
- The server can set httponly cookies on the client.
- Servers can receive HTTP-only cookies and normal cookies sent from the client 
- When we are setting cookies in response from the server, and when the client is on a different origin, An extra cookie name, `SameSite=none`, and an attribute called `secure` should be present at the end of the cookies declaration.
- When we are setting cookies in response from the server, the server should set response headers like `Access-Control-Allow-Credentials` to `true` and `Access-Control-Allow-Origin` to be the origin of the front-end. 
- Learned about how to set multiple cookies from the server using an array of strings syntax in JavaScript.
  #### Syntax - 
  ```
  res.set({
    'Set-Cookie': [
      "cookie1=value; SameSite=none; secure",
      "cookie2=value; SameSite=none; secure",
      "cookie3=value; SameSite=none; secure",
    ]
  })
  ```  

- Learned about how to set cookies on the server using a built-in utility called `res.cookies`. 
- #### Syntax - 
  ```
  res.cookies("cookie-name", "cookie-value", options object:{
    same-site: 'none', 
    secure: true, 
    max-age: milliseconds,
  })
  ``` 
- Learned about How to access cookies sent from the client in the request object using a package called `cookie-parser`. 

## Lecture 36 - 
### Implemented very basic `security less` user login functionality - 

**Implementation: -**
- The client will be on the `user/login` route to send his login credentials, such as username, email, and password. 
- Extracting the credentials, such as username and password, from `request.body` sent by the client; 
- finding the user in usersData using username or password then added validation check for both;
- if the user found successfully using his password or user ID sending its `used id` with a cookie in request, setting the userID using `res.cookie`;
- Did all configurations for cross-origin cookie sharing, such as `credentials: include` in every fetch request from the client, and `Access-Control-Allow-Origin: '**frontend'`, `Access-Control-Allow-Credentials: true` and sending cookies from the server with strict credentials such as `httponly`, `Secure`, `SameSite=None`, and `Max-Age`. 
- Client will send that received cookie from the server with every next request. 
- Implemented a global authentication middleware for checking the user ID cookie from every client request. If the user ID cookie is not present in the client request, send a `401 Unauthorized` response. 
- If the client gets a `401 Unauthorized` status code in the front-end, then he will be redirected to the login page. 
- With the help of the `credentials: 'include'` field from every request from the frontend, the client will send It's a user ID authentication key for accessing any directory or file resource on the server. If the user ID authentication key is not present in the request object from the client, then he will see an obvious 401 Unauthorized error and will be redirected to the login page. 

## Lecture 36 - Implementing user specific access control
- Initial flow of serving directory contents was - we were sending 0th directory from the directory database, now we had multiple users so we are getting there `userID` and finding their `root dir id` and sending it instead of sending 0th directory from the directory database.
- fixed a problem - by using a route `/file/**random userID**` any users can access other users files. 
- for fixing that finding the file's parentDir; then finding the parentDir's userID; comparing the requested users id and file's parentDir's userID for checking if the user belongs to that file.

## Lecture 37 - Implemented user login and logout functionality
- made a `/user` GET route on server, for sending `userName` and `email` after reading its `uid` cookie from incoming request.
- sending request on `/user` route from frontend to get user email and name; after getting both credentials, showing the user details such as name and email on the ui as `user profile`
- in the user profile, provided a `logout` button, after clicking on it a `post request` will be sent on `/user/logout` POST route on the server with user's uid cookie
- server will receive this logout request on /user/logout route and delete `user's login uid` from the browser 
- made a lot of changes in frontend to integrating login and logout feature UI 

## Lecture 40 - Request parameters validation using the `router.param` method 
On every file or directory route on our server, we are expecting the resource ID in `request.params` from the client to be a unique `crypto.randomUUID`. But by any mistake, the resource ID in request params can be invalid or incorrect, it can cause unexpected behaviors on the client and the server. 
For fixing that problem, using `router.params` and a middleware handler function, which will strictly check the resource ID in request params to be a string like a crypto random UUID, checking it using a regular expression. 

## Lecture 41 - 
- Learned about HTTP redirection in express.js
- We can implement HTTP redirection on our Express server by sending a `301 status code` and a response header called `Location` with the site's URL where we wanted to redirect the user. 
- For implementing HTTP redirection on our server or registered domain, we can use different methods such as `response.redirect`, `response.setHeader`, `response.writeHead`, and `response.end`. 
- There are various types of status codes for implementing HTTP redirection, and according to that, whenever the status code changes, the browser handles that redirection differently. 

| **Code** | **Redirect Type**      | **Method Behavior**                | **Caching** | **Use Case**                        |
|----------|-------------------------|-------------------------------------|-------------|--------------------------------------|
| **300**  | Multiple choices        | Client decides                     | No          | Listing multiple resource options   |
| **301**  | Permanent               | Method may change (`POST` → `GET`) | Yes         | URL restructuring, SEO redirects    |
| **302**  | Temporary               | Method may change (`POST` → `GET`) | No          | Temporary maintenance               |
| **303**  | Temporary (`GET` only)  | Always changes to `GET`            | No          | Form submissions, A/B testing       |
| **304**  | Not Modified            | No redirection; uses cache         | Yes         | Cache validation                    |
| **307**  | Temporary (Preserves)   | Method stays the same              | No          | Temporary redirects with data       |
| **308**  | Permanent (Preserves)   | Method stays the same              | Yes         | Permanent API migration             |

## Lecture 42 - FormData in Depth
- Learned about how we can send form data from html forms in `application/www-x-from-urlencoded`, `multipart/formdata`, `text/plain` and `json` formats.    
- for parsing `application/www-x-from-urlencoded` format data we can use `express.urlencoded()` middleware with configuration settings like `extended: true/false` 
- for parsing `multipart/formdata` format data we can use libraries like `multer` with various configuration.
- for parsing `text/lain` format data we can use `express.text()` middleware. 
- if the server is not using correct data parsing middlewares, the data can be accessed on `req.on('data')`, and if server is not using correct data parsing middlewares, then the data can be accessed on `req.body`.
- standard practice is to send the data from the client in `json` format along with the `Content-type` request header set to `application/json`. and for parsing json data on the server we can user `express.json()` middleware.

## Lecture 43, 44 - userEncode: extended:true vs extended:false and Nested Routing in Express  
- Learned about what is the difference between `express.urlencoded({extended: true})` vs `express.urlencoded({extended: false})`
- Learned about how to define multilevel nested routes in our Express APIs

## Lecture 45, 46 - Using Regex and Arrays (for multiple route defining) in Express API routes
- Learned about how we can use Regex in Routes to match some specific and complex conditions for `req.prams`
- in the condition where we sending same response on tow different routes, we can use this expression - `user/comments|commentsCount`. for the or operator (|) express uses regex behind the scene. 
- In routes `/:id` and `/:id?` the `:` and `?` express is using regex behind the scene to match the routes and request params.
- By using regex in express route we can get the advantage of complex routes and req.params matching but it comes with some risks like 
  - Low performant APIs because regex uses heavy compute power then normal routes
  - potential risk of **ReDos Attacks (Regular expression denial-of-service attacks)**
- Learned about : we can use array syntax to define multiple routes in an Express API route - 
  - **syntax :** `router.get(['/users', '/usersPosts', '/userComments'], handler())` 