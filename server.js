const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.listen(3000, ()=>{
    console.log("Server app listening on Port 3000");
});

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