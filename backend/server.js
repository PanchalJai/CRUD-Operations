const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");
const cors = require("cors");
const route = require("./routes/user.js")

const app = express(); 



app.use(bodyParser.json());
app.use(cors());
dotenv.config();

const PORT = process.env.PORT || 8080;
const MONGO_URL = process.env.MONGO_URL;

mongoose.connect(MONGO_URL)
    .then(()=> {
        console.log("Mongo DB connected successfully...");
        app.listen(PORT, () => {
            console.log(`app is listening  at port: ${PORT}`);
        });
    }).catch((err) => {
        console.log(err);
    });

app.use("/api", route);