// Sækir express pakkann.
// Express hjálpar þér að búa til vefþjón.
const express = require("express");

// Býr til router.
// Router er mini vefþjónn.
// Hann heldur utan um slóðir.
const router = express.Router();

// Sækir moviesController.
// Controller inniheldur kóða sem keyrir þegar slóð er opnuð.
const herosController = require("../controllers/heros.controller");

// Þegar notandi fer á "/".
// Þá keyrir index fallið í moviesController.
router.get("/", herosController.index);

// Þegar notandi fer á "/movie/:id".
// :id er breyta úr slóðinni.
// Þá keyrir detail fallið í moviesController.
router.get("/hero/:id", herosController.detail);

// Flytur router út.
// Leyfir öðrum skrám að nota hann.
module.exports = router;
