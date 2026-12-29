import pool from "./db.js";

const databaseTest = async () => {
    try {
        const [rows] = await pool.query("SELECT 1 + 1 AS result");
        console.log("MySQL connected!", rows);
    }
    catch (error) {
        console.log(`Connection failed: ${error.message}`);
    }

    finally {
        await pool.end();
    }
}

databaseTest();