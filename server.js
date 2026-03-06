// 1. Setja upp express
require("dotenv").config();
const express = require("express");
const path = require("path");

const herosRouter = require('./src/routes/heros.routes');

const app = express();
const PORT = 3000;

// 2. view engine
app.set('views', path.join(__dirname, 'src', 'views'));
app.set('view engine', 'ejs');

// 3. statískar skrár
app.use(express.static(path.join(__dirname, "public")));

// 4. grunn slóð
app.use("/", herosRouter);

app.use((rew, res, next) => {
    res.status(404).render('404', { title: 'Síða fannst ekki'});
});

app.use((err, rew, res, next) => {
    console.error(err.stack);
    res.status(500).send('Eitthvað fór úrskeiðis!');
});

app.listen(PORT, () => {
    console.log('Server keyrir á http://localhost:${PORT}');
});