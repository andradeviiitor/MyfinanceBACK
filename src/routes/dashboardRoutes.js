const express = require('express');
const authenticate = require('../middlewares/auth');
const controller = require('../controllers/dashboardController');

const router = express.Router();
router.use(authenticate);
router.get('/summary', controller.summary);

module.exports = router;
