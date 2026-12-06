const express = require('express');
const newsController = require('../controllers/newsFeedsController');
const authController = require('../controllers/authController');

const router = express.Router();

router.get('/', newsController.getAllNews);
router.get('/:id', newsController.getNews);

router.use(authController.protect);
router.use(authController.restrictTo('sme'));

router.post('/', newsController.createNews);
router.patch('/:id', newsController.updateNews);
router.delete('/:id', newsController.deleteNews);

module.exports = router;
