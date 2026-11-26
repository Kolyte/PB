const express = require('express');
const router = express.Router();
router.use(express.static('../frontend',{index:'home.html',extensions:["html"]}))
module.exports = router;