import API from "./API";

const getAnalytics = async () => {
    try {
        const response = await API.get("/admin/dashboard/statistics/analytics");
        return response.data;
    } catch (error) {
        console.log("Error: ", error);
        throw error;
    }
}

export { getAnalytics };