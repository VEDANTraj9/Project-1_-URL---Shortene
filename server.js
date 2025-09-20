import express from 'express'
import mongoose from 'mongoose';
import { shortUrl, getOriginalUrl } from "./Controllers/url.js";

const app = express();

app.use(express.urlencoded({ extended: true }))

mongoose
    .connect(
        "mongodb+srv://manikantraj060_db_user:5u67TDdBPJeIJ7yv@cluster0.pxnfzww.mongodb.net/",
        {
            dbName: "NodeJS_MVC_Express",
        }
    )
    .then(() => console.log("MongoDb Connected..!"))
    .catch((err) => console.log(err));


// rendering the ejs file
app.get('/', (req, res) => {
    res.render("index.ejs", { shortUrl: null })
})

// shorting url logic
app.post('/short', shortUrl)

// redirect to original url using short code :- dynamic routing
app.get("/:shortCode", getOriginalUrl);

const PORT = 33000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});


