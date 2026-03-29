import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);

    const login = (email, password) => {
        const fakeUser = { email };
        setUser(fakeUser);
        localStorage.setItem("user", JSON.stringify(fakeUser));
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem("user");
    }

    const signup = (email, password) => {
        const newUser = { email };
        setUser(newUser);

    }
    return (
        <AuthContext.Provider value={{ user, login, logout, signup }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);