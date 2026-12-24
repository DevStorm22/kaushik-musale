const API_URL = "http://localhost:5000/testimonial";

async function getTestimonials () {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error("Unable to fetch testimonials")
    }
    return await response.json();
};

export default getTestimonials;