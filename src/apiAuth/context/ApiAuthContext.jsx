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

 async function refreshAccessToken() {
  const response = await fetch(
    "https://dummyjson.com/auth/refresh",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        refreshToken: user.refreshToken,
        expiresInMins: 30,
      }),
    }
  );

  const data = await response.json();

 if (!response.ok) {
  const error = new Error(
    data.message || "Token refresh failed"
  );

  error.status = response.status;

  throw error;
}
  
  setUser((currentUser) => ({
    ...currentUser,
    ...data,
  }));

  return data;
};

 return (
  <ApiAuthContext.Provider value={{ user, login, logout, refreshAccessToken }}>
    {children}
  </ApiAuthContext.Provider>
);

}

export default ApiAuthProvider;