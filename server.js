const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use(express.static(path.join(__dirname, 'public')));

const workingHoursMiddleware = (req, res, next) => {
    const currentDate = new Date();
    const currentDay = currentDate.getDay();
    const currentHour = currentDate.getHours(); 

    
    if (currentDay >= 1 && currentDay <= 5 && currentHour >= 9 && currentHour < 17) {
        next(); 
    } else {
        
        res.render('closed', { title: 'Closed | Isra\'s Pâtisserie' });
    }
};


app.use(workingHoursMiddleware);

// ─── ROUTES ───

// Home Page
app.get('/', (req, res) => {
    res.render('home', { title: 'Home | Isra\'s Pâtisserie' });
});

// Our Services Page
app.get('/services', (req, res) => {
    res.render('services', { title: 'Our Services | Isra\'s Pâtisserie' });
});

// Contact Us Page
app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us | Isra\'s Pâtisserie' });
});


app.listen(PORT, () => {
    console.log(`Server is running smoothly on http://localhost:${PORT}`);
});