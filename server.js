require('dotenv').config();

const mongoose = require('mongoose');
const express = require('express');
const app = express();

app.set('view engine', 'ejs');

const Notices = [
    {
        notice: "Mid-Sem Schedule", category: "Examinations"
    },
    {
        notice: "Annual College Fest", category: "Events"
    },
    {
        notice: "Campus Placement Drive", category: "Placements"
    }
];

app.get('/', (req, res)=>{
    res.render('index.ejs', { Notices } );
});

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully!");

        app.listen(3000, () => {
            console.log("Server app listening on Port 3000");
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
    }
}

startServer();
