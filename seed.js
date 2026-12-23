require('dotenv').config();

const mongoose = require('mongoose');
const Notice = require('./models/Notice');

async function createNotice() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("Database connected!");

        const notice = await Notice.create({
            title: "Mid-Semester Examination Schedule",
            description: "Mid-semester examinations will begin from 15 January. Students should check the official timetable.",
            category: "Examinations"
        });

        console.log("Notice created successfully!");
        console.log(notice);

    } catch (error) {
        console.log("Error:", error.message);

    } finally {
        await mongoose.disconnect();
    }
}

createNotice();