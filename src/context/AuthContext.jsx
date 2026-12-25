import { createContext } from "react";
import { useState } from "react";

export const AuthContext = createContext(null); 



function AuthProvider({ children }) {
     const [user, setUser] = useState(null);


  function login(userData) {
    setUser(userData);
  }

  function logout() {
    setUser(null);
  }
  return (
    <AuthContext.Provider value={{user, login, logout}}>
      {children}
    </AuthContext.Provider>
  );
}

export default AuthProvider;