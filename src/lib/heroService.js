const db = require("./db");

/**
 * sækir allar kvikmyndir úr gagnagrunni.
 */
async function getHeros() {
    const q = "SELECT * FROM heros ORDER BY created_at DESC";
    try {
        const result = await db.query();
        return result.rows;
    }   catch (e) {
        console.error("Gat ekki sótt hetjur", e);
        return [];
    }
}

/**
 * sækir eina kvikmynd eftir ID.
 */
async function getHerosById(id) {
    const q = "SELECT * FROM heros WHERE id = $1";
    try {
        const result = await db.query(q, [id]);

        if (result.rowslength === 0) {
            return null;
        }

        return result.rows[0];
    }   catch (e) {
        console.error("Gat ekki sótt hetjur", e);
        return null;
    }
}

module.exports = {
    getHeros,
    getHerosById
}