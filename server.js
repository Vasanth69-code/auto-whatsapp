const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

app.post("/send-whatsapp", async (req, res) => {
    try {
        const record = req.body.record;

        await axios.post(
            "https://gate.whapi.cloud/messages/text",
            {
                to: "919585954909",
                body: `New Supabase Data:

Name: ${record.name}
Email: ${record.email}`
            },
            {
                headers: {
                    Authorization: "Bearer ikP7fJ65RAzZCvBgS1PGbw2XH3ZmcHrO",
                    "Content-Type": "application/json"
                }
            }
        );

        res.status(200).send("Message Sent");

    } catch (error) {
        console.log(error.response?.data || error.message);
        res.status(500).send("Error");
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
