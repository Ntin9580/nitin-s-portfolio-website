const mongoose = require("mongoose");

const contentservicesSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: ["title", "metaDescription", "sec2content", "image", "features", "process", "faqs", "cta", "ctaDescription"],
            required: true
        },

        text: {
            type: String
        },

        items: [{
            type: String
        }],

        sec2heading: {
            type: String
        },

        sec2para1: {
            type: String
        },

        sec2para2: {
            type: String
        },

        featureheading: {
            type: String
        },

        featureDescription1: {
            type: String
        },

        featureDescription2: {
            type: String
        },

        processheading: {
            type: String
        },

        processDescription: {
            type: String
        },

        question: {
            type: String
        },

        answer: {
            type: String
        },

        ctaTitle: {
            type: String
        },

        ctaDescription: {
            type: String
        },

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

const servicesSchema = new mongoose.Schema({

    title: String,
    metaDescription: String,
    slug: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },

    content: [contentservicesSchema]

});


const Services = mongoose.model("Services", servicesSchema);

module.exports = Services;