require('dotenv').config();

const Notice = require('./models/Notice');
const mongoose = require('mongoose');
const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', async (req, res)=>{
    try {
        const selectedCategory = req.query.category;
        const filter = {};
        if (selectedCategory) {
            filter.category = selectedCategory;
        }
        const notices = await Notice.find(filter).sort({ createdAt: -1 });
        res.render('index.ejs', { notices, selectedCategory });
    } catch (error) {
        console.error(error.message);
        res.status(500).send("Error loading notices");
    }
});

app.get('/notices/new', (req, res) => {
    res.render('new.ejs');
});

app.post('/notices', async (req, res) => {
    try {
        const { title, description, category } = req.body;

        await Notice.create({
            title,
            description,
            category
        });

        res.redirect('/');
    } catch (error) {
        console.error(error.message);
        res.status(400).send("Error creating notice: " + error.message);
    }
});

app.get('/notices/:id', async (req, res) => {

    try {
        const notice = await Notice.findById(req.params.id);
        if (!notice) {
            return res.status(404).send("Notice not found");
        }
        res.render('notice.ejs', { notice });
    } catch (error) {
        console.error(error.message);
        res.status(400).send("Invalid notice ID");
    }

});

app.get('/notices/:id/edit', async (req, res) => {
    try {
        const notice = await Notice.findById(req.params.id);

        if (!notice) {
            return res.status(404).send("Notice not found");
        }

        res.render('edit.ejs', { notice });
    } catch (error) {
        console.error(error.message);
        res.status(400).send("Invalid notice ID");
    }
});

app.post('/notices/:id/edit', async (req, res) => {
    try {
        const { title, description, category } = req.body;

        const updatedNotice = await Notice.findByIdAndUpdate(
            req.params.id,
            { title, description, category },
            { runValidators: true }
        );

        if (!updatedNotice) {
            return res.status(404).send("Notice not found");
        }

        res.redirect(`/notices/${req.params.id}`);
    } catch (error) {
        console.error(error.message);
        res.status(400).send("Error updating notice: " + error.message);
    }
});

app.post('/notices/:id/delete', async(req, res)=>{
    try{
        const deletedNotice = await Notice.findByIdAndDelete(req.params.id);

        if(!deletedNotice){
            return res.status(404).send("Notice not found");
        }

        res.redirect('/');
    } catch(error){
        console.error(error.message);
        res.status(400).send("Error deleting notice: " + error.message);
    }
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


