# Basic user creations, login/logout, db navigation, listing users 

##  Start server with authentication enabled - mongod --auth

##  Switch to the admin database and create a user - 
```
db.createUser({
    name: 'username',
    pwd: 'password',
    roles: [{"role": "root", "db": "admin"}]
})
```

##  Login user using username and password - 
- 1st way -
```
db.auth({
    name: 'username',
    pwd: 'password',
})
```

- 2end way - 
`db.auth({'username', 'password'})`

## List users of a specific database - 
`db.getUsers()`

## List users across all dbs - 
`db.system.users.find()`

## Log out the current user 
`db.logout()`


# Connecting/logging in with the database using `mongosh`, using username and password - 

```
command 1 - using username, password, and authentication database flags  
mongosh --port <port> -u <username> -p <password> --authenticationDatabase "dbname"


command 2 - Using a connection string 
mongosh "mongodb://<username>:<password>@<localhost>:27017:/<dbname>" 
```
