
import axios from "axios";

const API = axios.create({
    baseURL: "/api/groceries",
    headers: {
        "Content-Type": "application/json"
    }
});

// Get all groceries
export const getGroceries = () => API.get("/");

// Get grocery summary
export const getSummary = () => API.get("/summary");

// Add a grocery
export const addGrocery = (data) => API.post("/", data);

// Update a grocery
export const updateGrocery = (id, data) =>
    API.put(`/${id}`, data);

// Delete a grocery
export const deleteGrocery = (id) =>
    API.delete(`/${id}`);

export default API;
