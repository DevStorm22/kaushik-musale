import API from "./API";

const trackPageView = async (visitorData) => {
    try {
        const response = await API.post("/visitor", visitorData);
        return response.data;
    } catch (error) {
        console.error("Error tracking visitor:", error);
        throw error;
    }
};

export { trackPageView };