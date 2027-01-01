import mongoose from "mongoose";

await mongoose.connect('mongodb://admin:admin123@localhost');

mongoose.set('autoCreate', false) // for stopping the auto-creation of collections
const UserModel = new mongoose.model("User", {name: String});

UserModel.insertOne({name: 'sidd'})