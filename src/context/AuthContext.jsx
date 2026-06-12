import { createContext, useState } from "react";

export const AuthContext = createContext();

export const AuthContextProvider = ({ children }) => {
    const [count, setCount] = useState(2)
    

return (
    <AuthContext.Provider value={{ count,setCount }}>
        {children}
    </AuthContext.Provider>
)
}