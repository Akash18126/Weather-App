require("dotenv").config();

const express = require('express');
const app = express();

app.use(express.static("public"));

// Weather API Route
app.get("/weather", async (req, res) => {

    let city = req.query.city;

    try {
        let response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${process.env.API_KEY}`
        );

        let data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                message: data.message || "Weather data not found"
            });
        }

        res.json(data);

    } catch (error) {
        res.status(500).json({
            message: "Something went wrong"
        });
    }

});

app.listen(3000, () => {
    console.log(`app listening on port 3000`);
});
