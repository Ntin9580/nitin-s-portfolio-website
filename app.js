require("dotenv").config();

// const dns = require("node:dns");
// dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const path = require("path");
const app = express();
const PORT = process.env.PORT || 8000;
const mongoose = require("mongoose");
const Blog = require("./models/blog");
const Services = require("./models/services");
const enquiryRoutes = require("./routes/enquiryroute");

const blogRoutes=require("./routes/route");

app.use('/static', express.static('static'));
// app.use(express.urlencoded());

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.use("/", blogRoutes);
app.use("/contact", enquiryRoutes);

async function startServer() {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected");

        app.listen(PORT, () => {
            console.log(`The application started on port ${PORT}`);
        });

    } catch (error) {
        console.error("Unable to connect to MongoDB:", error);
        process.exit(1);
    }
}

startServer();