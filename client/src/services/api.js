
import axios from "axios";

// Backend API URL
const BASE_URL = import.meta.env.VITE_API_URL || "";

// Create Axios instance
const API = axios.create({
    baseURL: `${BASE_URL}/api/groceries`,
    headers: {
        "Content-Type": "application/json"
    }
});

// 1. GET - Fetch all groceries
export const getGroceries = async () => {
    return API.get("/");
};

// 2. GET - Fetch grocery summary
export const getSummary = async () => {
    return API.get("/summary");
};

// 3. POST - Add a grocery item
export const addGrocery = async (data) => {
    return API.post("/", data);
};

// 4. PUT - Update a grocery item
export const updateGrocery = async (id, data) => {
    return API.put(`/${id}`, data);
};

// 5. DELETE - Delete a grocery item
export const deleteGrocery = async (id) => {
    return API.delete(`/${id}`);
};

export default API;
