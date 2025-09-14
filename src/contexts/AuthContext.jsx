import React, { createContext, useState, useContext, useEffect } from "react";
import { fetchTableData } from "../services/api";

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const authStatus = localStorage.getItem("isAuthenticated");
    const storedEmployees = localStorage.getItem("employees");
    if (authStatus === "true") setIsAuthenticated(true);
    if (storedEmployees) setEmployees(JSON.parse(storedEmployees));
  }, []);

  const login = async (username, password) => {
    setLoading(true);
    try {
      // Demo credentials
      if (username === "testuser" && password === "Test123") {
        const data = await fetchTableData({ username: "test", password: "123456" });

        const employeeData =
          data?.TABLE_DATA?.data?.map((emp, index) => ({
            id: index + 1,
            name: emp[0],
            position: emp[1],
            office: emp[2],
            employeeId: emp[3],
            startDate: emp[4],
            salary: emp[5],
          })) || [];

        setEmployees(employeeData);
        setIsAuthenticated(true);
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("employees", JSON.stringify(employeeData));

        setLoading(false);
        return { success: true };
      } else {
        setLoading(false);
        return { success: false, error: "Invalid username or password" };
      }
    } catch (error) {
      setLoading(false);
      return { success: false, error: "Network error. Please try again." };
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setEmployees([]);
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("employees");
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, employees, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
