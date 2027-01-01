import API from "./API";

const getAnalytics = async () => {
    try {
        const response = await API.get("/admin/dashboard/statistics/analytics");
        return response.data;
    } catch (error) {
        console.log("Error: ", error);
        throw error;
    }
};

const getTrafficAnalytics = async (range) => {
    try {
        const response = await API.get("/admin/dashboard/statistics/analytics/traffic", 
            { params: { range } }
        );
        return response.data;
    } catch (error) {
        console.error("Error fetching traffic analytics:", error);
        throw error;
    }
}

export { getAnalytics, getTrafficAnalytics };