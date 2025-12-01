const express = require('express');
const router = express.Router();
const movieCtrl = require('../controllers/movieController');
const auth = require('../middleware/auth');

router.get('/', movieCtrl.list);
router.get('/add', auth, movieCtrl.showAdd);
router.post('/add', auth, movieCtrl.add);
router.get('/:id', movieCtrl.details);

module.exports = router;
