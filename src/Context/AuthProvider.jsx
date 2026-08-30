import { createContext, useContext, useEffect, useState } from "react";
import api from "../Client/api"; const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Get the currently authenticated user 
    const fetchUser = async () => {
        const token = localStorage.getItem("auth_token");
        if (!token) {
            setUser(null);
            setLoading(false);
            return;
        }
        try {
            const response = await api.get("/auth/me");
            setUser(response.data);
        } catch (error) {
            console.error("Failed to fetch user:", error);
            localStorage.removeItem("auth_token");
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    // Register 
    const register = async (name, email, password) => {
        const response = await api.post("/auth/register", {
            name, email, password,
        });

        const { access_token, user } = response.data;

        // Save JWT 
        localStorage.setItem("auth_token", access_token);

        // User is immediately authenticated 
        setUser(user); return response.data;
    };

    // Login 
    const login = async (email, password) => {
        const response = await api.post("/auth/login", {
            email, password,
        });
        const { access_token } = response.data;

        // Save JWT 
        localStorage.setItem("auth_token", access_token);

        // Fetch the authenticated user from a known-good source
        // instead of trusting the shape of the login response.
        await fetchUser();

        return response.data;
    };

    // Logout 
    const logout = () => {
        localStorage.removeItem("auth_token");
        setUser(null);
    };

    // Check authentication when app starts 
    useEffect(() => {
        fetchUser();
    }, []);

    const value = {
        user,
        loading,
        register,
        login,
        logout,
        fetchUser,
        isAuthenticated: !!user,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>);
}


export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used inside AuthProvider");
    }
    return context;
}