import { useCallback, useEffect, useState } from "react"; 
import { getMe } from "./services/auth.api";
import { AuthContext } from "./auth-context";

// 2. AuthProvider Component
export const AuthProvider = ({ children }) => { 
    const [user, setUser] = useState(null); 
    const [loading, setLoading] = useState(true);

    const handleLogout = useCallback(() => {
        localStorage.removeItem("token");
        setUser(null);
    }, []);

    useEffect(() => {
        const checkToken = async () => {
            const token = localStorage.getItem("token");
            if (!token) {
                setLoading(false);
                return;
            }

            try {
                // Ensure Axios has the token for this request
                const data = await getMe();
                if (data && data.user) {
                    setUser(data.user);
                } else {
                    handleLogout();
                }
            } catch (err) {
                console.error("Auth check failed:", err);
                if (err.response?.status === 401) {
                    handleLogout();
                }
            } finally {
                setLoading(false);
            }
        };

        checkToken();
    }, [handleLogout]);

    const value = {
        user,
        setUser,
        loading,
        setLoading,
        handleLogout,
        isAuthenticated: !!user
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};
