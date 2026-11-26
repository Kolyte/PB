const express = require('express');
const router = express.Router();
const path = require('path')
router.get('/', (req, res) => {
  res.sendFile(path.join(__dirname,'..','..','frontend/home.html'));
});

router.get('/about', (req, res) => {
  res.send('Welcome to about us page');
});

router.get('/contact', (req, res) => {
  res.send('Welcome to contact us page');
});

module.exports = router;