import { useContext } from "react";
import { AuthContext } from "../auth-context";
import { login, register, logout } from "../services/auth.api";

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    
    const { user, setUser, loading, setLoading, handleLogout: clearAuth } = context;

    // 1. Handle Login
    const handleLogin = async ({ email, password }) => {
        setLoading(true);
        try {
            const data = await login({ email, password });
            if (data && data.token) {
                localStorage.setItem("token", data.token);
                setUser(data.user);
                return { success: true, data };
            }
        } catch (err) {
            console.error("Login error:", err);
            const errorMsg = err.response?.data?.message || "Invalid email or password.";
            return { success: false, error: errorMsg };
        } finally {
            setLoading(false);
        }
    };

    // 2. Handle Register
    const handleRegister = async ({ name, email, password }) => {
        setLoading(true);
        try {
            const data = await register({ name, email, password });
            if (data && data.token) {
                localStorage.setItem("token", data.token);
                setUser(data.user);
                return { success: true, data };
            }
        } catch (err) {
            console.error("Register error:", err);
            const errorMsg = err.response?.data?.message || "Registration failed.";
            return { success: false, error: errorMsg };
        } finally {
            setLoading(false);
        }
    };

    // 3. Handle Logout (with API call)
    const handleLogout = async () => {
        setLoading(true);
        try {
            await logout();
        } catch (err) {
            console.error("Logout error:", err);
        } finally {
            clearAuth(); // Clear local state anyway
            setLoading(false);
        }
    };

    return {
        user,
        loading,
        handleLogin,
        handleRegister,
        handleLogout,
        isAuthenticated: !!user
    };
};
