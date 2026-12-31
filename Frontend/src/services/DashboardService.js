import API from "./API";

const getDashboardStatistics = async () => {
    try {
        const response = await API.get("/admin/dashboard/statistics");
        return response.data;
    } catch (error) {
        console.log("Error: ", error);
        throw error;
    }
};

export { getDashboardStatistics };