const express = require("express");
const { create, getAllUsers, getUserById, updateUser, deleteUser} = require("../controllers/user");

const route = express.Router();

route.post("/user/new", create );
route.get("/users", getAllUsers);
route.get("/user/:id", getUserById);
route.put("/update/user/:id", updateUser);
route.delete("/delete/user/:id", deleteUser);


module.exports = route;