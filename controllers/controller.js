const Blog = require("../models/blog");
const Services = require("../models/services");
const Enquiry = require("../models/enquiry");

exports.submitEnquiry = async (req, res) => {
try {
const {
name,
email,
phone,
projectType,
requirements
} = req.body;

    if (
        typeof name !== "string" ||
        typeof email !== "string" ||
        typeof phone !== "string" ||
        typeof projectType !== "string" ||
        typeof requirements !== "string"
    ) {
        return res.status(400).json({
            success: false,
            message: "Please provide valid form details."
        });
    }

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanPhone = phone.trim();
    const cleanRequirements = requirements.trim();

    if (
        !cleanName ||
        !cleanEmail ||
        !cleanPhone ||
        !cleanRequirements ||
        cleanRequirements.length < 10
    ) {
        return res.status(400).json({
            success: false,
            message: "Please complete all fields correctly."
        });
    }

    const enquiry = await Enquiry.create({
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
        projectType,
        requirements: cleanRequirements
    });

    return res.status(201).json({
        success: true,
        message: "Your enquiry has been submitted successfully.",
        enquiryId: enquiry._id
    });

} catch (error) {
    console.error("Enquiry submission error:", error);

    if (error.name === "ValidationError") {
        return res.status(400).json({
            success: false,
            message: "Please check your details and try again."
        });
    }

    return res.status(500).json({
        success: false,
        message: "Something went wrong. Please try again later."
    });
}

};


exports.getHomePage = async (req,res)=>{

const articles=await Blog.find();
const services=await Services.find();

res.render("home",{

articles,
services

});

}

exports.getArticlePage = async (req,res)=>{

    // const id = req.params.id;
    const slug = req.params.slug;

    // const blog = await Blog.findById(id);
    const blog = await Blog.findOne({ slug: slug });

    if (!blog) { return res.status(404).send("Article not found"); }

    res.render("blog", {
        blog
    });
    
};

exports.getServicePage = async (req, res) => {

    const slug = req.params.slug;

    const services = await Services.findOne({ slug: slug });

    if (!services) {
        return res.status(404).send("Services are not available");
    }

    const title = services.content.find(
        block => block.type === "title"
    );

    const metaDescription = services.content.find(
        block => block.type === "metaDescription"
    );

    const heroImage = services.content.find(
        block => block.type === "image"
    );

    const sec2content = services.content.find(
        block => block.type === "sec2content"
    );

    const features = services.content.filter(
        block => block.type === "features"
    );


    const process = services.content.filter(
        block => block.type === "process"
    );

    const faqs = services.content.filter(
        block => block.type === "faqs"
    );

    const cta = services.content.find(
        block => block.type === "cta"
    );

    const ctaDescriptionBlock = services.content.find(
        block => block.type === "ctaDescription"
    );

    const ctaDescription = cta?.ctaDescription ||
                          ctaDescriptionBlock?.text ||
                          "";


    res.render("services", {

        services,

        title,
        metaDescription,
        heroImage,

        sec2content,

        features,

        process,

        faqs,

        cta,
        ctaDescription

    });

};

exports.getWorkPage = async (req,res)=>{

res.render("work");

}

exports.getAboutPage = async (req,res)=>{

res.render("about");

}

exports.getContactPage = async (req,res)=>{

res.render("contact");

}