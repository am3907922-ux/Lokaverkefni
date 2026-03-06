const heroService = require("../lib/heroService");

const index = (req, res) => {
    const heros = movieService.getHeros();
    res.render("index", { title: "Hetjuvefurinn", heros});
};


async function hero(req, res) {
    const id = req.params.id;
    const hero = await heroService.getHerosId(id);
    console.log("Beðið im ID:", id);
    console.log("Fannst mynd:", hero);
    if (!hero) {
        return res.status(404).render("404", { title: "Síða fannst ekki" });
    }

    res.render("hero-datails", { title: hero.title, hero});
};

module.exports = {
    index,
    hero,
};