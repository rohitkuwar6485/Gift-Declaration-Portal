import api from "./api";

// Login user
export const loginUser = async (credentials) => {
  try {
    const res = await api.post("/users/login", credentials, { withCredentials: true });
    return res.data; // { user: {...}, token: '...' }
  } catch (error) {
    throw error;
  }
};

// Get current logged-in user
export const getCurrentUser = async () => {
  try {
    const res = await api.get("/users/me", { withCredentials: true });
    console.log("Current user data from backend:", res.data);
    return res.data;
  } catch (error) {
    if (error.response?.status === 401) {
      // User not logged in → normal case
      console.log("User not logged in");
      return null;
    }

    console.error("Failed to fetch current user:", error);
    throw error; // only real errors throw karo
  }
};

// Submit a new gift declaration
export const submitGiftDeclaration = async (giftData) => {
  try {
    const res = await api.post("/gifts", giftData, { withCredentials: true });
    return res.data;
  } catch (error) {
    throw error;
  }
};

// Get the current employee's submitted gifts
export const getMyGiftDeclarations = async () => {
  try {
    const res = await api.get("/gifts/my-gifts", { withCredentials: true });
    return res.data;
  } catch (error) {
    throw error;
  }
};

// Logout user
export const logoutUser = async () => {
  try {
    const res = await api.post("/users/logout", {}, { withCredentials: true });
    return res.data; // { message: "Logout successful" }
  } catch (err) {
    console.error("Logout failed:", err);
    throw err;
  }
};

// Fetch departments
export const fetchDepartments = async () => {
  try {
    const response = await api.get("/departments");
    return response.data;
  } catch (error) {
    throw new Error("Error fetching departments: " + error.message);
  }
};

// Fetch designations based on department
export const fetchDesignations = async (departmentId) => {
  try {
    const response = await api.get(`/designations/${departmentId}`);
    return response.data;
  } catch (error) {
    throw new Error("Error fetching designations: " + error.message);
  }
};

// Create new user
export const createUser = async (userData) => {
  try {
    const response = await api.post("/users", userData);
    return response.data;
  } catch (error) {
    throw new Error("Error creating user: " + error.message);
  }
};

// Get all users (HR, HOD, Compliance Officer)
export const getAllUsers = async () => {
  try {
    const res = await api.get("/users", { withCredentials: true });
    return res.data;
  } catch (error) {
    throw new Error("Error fetching users: " + error.message);
  }
};

// Create Department
export const createDepartment = async (departmentData) => {
  try {
    const res = await api.post("/departments", departmentData, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    throw new Error("Error creating department: " + error.message);
  }
};

// Create Designation
export const createDesignation = async (designationData) => {
  try {
    const res = await api.post("/designations", designationData, {
      withCredentials: true,
    });
    return res.data;
  } catch (error) {
    throw new Error("Error creating designation: " + error.message);
  }
};