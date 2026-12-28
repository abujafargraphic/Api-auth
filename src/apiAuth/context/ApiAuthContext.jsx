import { createContext, useState } from "react";
export const ApiAuthContext = createContext(null);

function ApiAuthProvider({ children }) {
  const [user, setUser] = useState(null);

  function login(userData) {
  setUser(userData);
};

function logout() {
  setUser(null);
};

 return (
  <ApiAuthContext.Provider value={{ user, login, logout }}>
    {children}
  </ApiAuthContext.Provider>
);

}

export default ApiAuthProvider;