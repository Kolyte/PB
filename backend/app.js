const express = require('express');
const pagesRouter = require('./routes/pages');

const app = express();

app.use(express.json()); 
app.use(express.static('frontend'))

app.use('/', pagesRouter);

module.exports = app;