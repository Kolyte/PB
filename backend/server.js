const express = require('express');
const app = require('./app.js');
const port = 8080;


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
