const express = require('express');
const router = express.Router();

// Home Page
router.get('/', (req, res) => {
    res.render('home', { title: 'Home | Isra\'s Pâtisserie' });
});

// Our Services Page
router.get('/services', (req, res) => {
    res.render('services', { title: 'Our Services | Isra\'s Pâtisserie' });
});

// Contact Us Page
router.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us | Isra\'s Pâtisserie' });
});

module.exports = router;