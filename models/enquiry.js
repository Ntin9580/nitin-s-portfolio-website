const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
{
name: {
type: String,
required: true,
trim: true,
maxlength: 100
},

    email: {
        type: String,
        required: true,
        trim: true,
        lowercase: true,
        maxlength: 254
    },

    phone: {
        type: String,
        required: true,
        trim: true,
        maxlength: 20
    },

    projectType: {
        type: String,
        required: true,
        enum: [
            "Business Website",
            "E-commerce Website",
            "Website Redesign",
            "Landing Page",
            "Web Application",
            "Other"
        ]
    },

    requirements: {
        type: String,
        required: true,
        trim: true,
        minlength: 10,
        maxlength: 5000
    },

    status: {
        type: String,
        enum: ["new", "contacted", "completed"],
        default: "new"
    }
},
{
    timestamps: true
}

);
module.exports = mongoose.model("Enquiry", enquirySchema);