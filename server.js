require('dotenv').config();

const Notice = require('./models/Notice');
const mongoose = require('mongoose');
const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.get('/', async (req, res)=>{
    const notice = await Notice.find().sort({ createdAt: -1 });

    res.render('index.ejs', { notice } );
});

app.get('/notices/:id', async (req, res) => {

    const notice = await Notice.findById(req.params.id);

    if (!notice) {
        return res.status(404).send("Notice not found");
    }

    res.render('notice.ejs', { notice });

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


