import API from "./API";

const getTestimonials = async () => {
    try {
        const response = await API.get("/testimonial");
        return response.data;
    } catch (error) {
        console.log("Error: ", error);
        throw error;
    }
};

export { getTestimonials };