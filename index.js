import express from "express"
import { generateShortCode, formatShortUrl, isValidUrl } from "./urlUtils.js";
import pool from "./db.js";

const app = express();
app.use(express.json());
app.use(express.static("public"));
const PORT = process.env.PORT || 3000;

app.post('/shorten', async (req, res) => {
    const oriUrl = req.body.originalUrl;
    if (!oriUrl || !isValidUrl(oriUrl)) {
        return res.status(400).json({ error: "Please provide a valid https:// or http:// URL" });
    }
    let randomCode = generateShortCode();
    for (let i = 0; i < 5; i++) {
        try {
            await pool.query("INSERT INTO urls (short_code, original_url) VALUES (?, ?)", [randomCode, oriUrl]);
            return res.status(201).json({ shortCode: randomCode, shortUrl: formatShortUrl(randomCode), originalUrl: oriUrl });
        }
        catch (error) {
            if (error.code === "ER_DUP_ENTRY") {
                console.log("Collision Detected, retrying...");
                randomCode = generateShortCode();
                continue;
            }
            console.error(error.message);
            return res.status(500).json({ error: "Database error" });
        }
    }
    return res.status(500).json({ error: "Could not generate a unique short code" });
});

app.get("/:shortCode", async (req, resp) => {
    const findCode = req.params.shortCode;
    try {
        const [receiveCode] = await pool.query("SELECT original_url FROM urls WHERE short_code = ?", [findCode]);
        if (receiveCode.length === 0) { return resp.status(404).send("404: Short URL not found"); }
        else {
            await pool.query("UPDATE urls SET clicks = clicks + 1 WHERE short_code = ?", [findCode]);
            resp.redirect(receiveCode[0].original_url);
        }
    }

    catch (error) {
        console.error(error.message);
        resp.status(500).send("500: Database error");
    }
});

app.listen(PORT, () => {
    console.log(`Server RUNNING at localhost http://localhost:${PORT}`);
});