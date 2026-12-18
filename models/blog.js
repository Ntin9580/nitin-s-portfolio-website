const mongoose = require("mongoose");

const contentBlockSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: ["heading", "paragraph", "list", "image"],
            required: true
        },

        text: {
            type: String
        },

        items: [{
            type: String
        }],

        url: {
            type: String
        },

        alt: {
            type: String
        },
        className: {
            type: String
        }
    },
    { _id: false }
);

const blogSchema = new mongoose.Schema({
    title: String,
    catagory: String,
    shortdesc: String,
    articleno: Number,
    image: String,

    slug: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    content: [contentBlockSchema]
    
});


const Blog = mongoose.model("Blog", blogSchema);

module.exports = Blog;