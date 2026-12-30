#URL-Shortener

This is a full-stack URL-Shortener project made using **Javascript**, **HTML**, and **CSS**.

The backend was made using **Express.js** and **Node.js**, connected to the front-end made with **HTML** and **CSS**, hosted online through **Microsoft Azure**.

The project can be reproduced locally on your own computer, and the live web app can also be seen [here](https://tiny-url-ashmeet-fuhxckhrcke0c4bp.denmarkeast-01.azurewebsites.net/).

***Note: The live web app may take a few seconds to load due to a cold start.***

*Steps to run URL-Shortener locally:*
1. Install Git, Node.js, and MySQL.
2. Clone repository, and do `npm install`.
3. Login to MySQL and create the following schema:
        1. `CREATE DATABASE url_shortener; USE url_shortener; CREATE TABLE urls ( id INT AUTO_INCREMENT PRIMARY KEY, short_code VARCHAR(10) NOT NULL UNIQUE, original_url TEXT NOT NULL, clicks INT NOT NULL DEFAULT 0, created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP );`
4. Create .env file with the following variables: `PORT=3000 BASE_URL=http://localhost:3000 DB_HOST=localhost DB_USER=root DB_PASSWORD= # blank if no password, otherwise your local MySQL password DB_NAME=url_shortener DB_SSL=false`
5. Run `npm start` and go to http://localhost:3000 to see local URL-Shortener.