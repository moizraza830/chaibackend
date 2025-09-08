require('dotenv').config()
const express = require('express');
const app = express();
const port = 4000;

app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get('/twitter', (req, res) => {
    res.send('hiteshdotcom');
});

app.get('/login', (req, res) => {
    res.send('<h1>Please login with chai or code</h1>');
});

// This is the route in question
app.get('/youtube', (req, res) => {
    res.send("<h2>I am Moiz raza</h2>");
});


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});