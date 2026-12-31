async function getTestimonials () {
    const response = await fetch(API_URL);
    if (!response.ok) {
        throw new Error("Unable to fetch testimonials")
    }
    return await response.json();
};

export default getTestimonials;