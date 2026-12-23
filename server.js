
// require("dotenv").config();

// const express = require("express");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// app.post("/translate", async (req, res) => {
//     try {
//         const { text, target } = req.body;

//         const response = await fetch(
//             "https://translation.googleapis.com/language/translate/v2",
//             {
//                 method: "POST",
//                 headers: {
//                     "Content-Type": "application/json"
//                 },
//                 body: JSON.stringify({
//                     q: text,
//                     target: target,
//                     key: process.env.GOOGLE_TRANSLATE_API_KEY
//                 })
//             }
//         );

//         const data = await response.json();

//         if (!response.ok) {
//             return res.status(response.status).json(data);
//         }

//         res.json({
//             translatedText: data.data.translations[0].translatedText
//         });

//     } catch (error) {
//         res.status(500).json({
//             error: error.message
//         });
//     }
// });

// app.listen(3000, () => {
//     console.log("Server running on port 3000");
// });
