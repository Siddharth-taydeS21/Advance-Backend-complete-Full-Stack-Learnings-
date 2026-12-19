// creating and switching to the DB
use('todosApp');

// creating a collection and adding documents 
db.todos.insertOne({title: "Learn Javascript", completed: true})

// another approach to create collections and adding documents
db.getCollection('users').insert({userName: 'user123', isAdmin: false})

// reading the data 
console.log(db.users.find())

// adding multiple docs in DB collections using Js programming 
for (let i = 1; i <= 10; i++) {
    db.todos.insertOne({
        title: `Task No. ${i}`,
        completed: i % 2 === 0 ? true : false
    })
}
console.log(db.todos.find())