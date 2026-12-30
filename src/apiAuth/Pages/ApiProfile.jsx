import { ApiAuthContext } from "../context/ApiAuthContext";
import { useContext, useState, useEffect} from "react";
import { apiFetch } from "../utils/apiFetch";

function ApiProfile() {

  const { user, refreshAccessToken, logout} = useContext(ApiAuthContext);
  console.log("Refresh function type:", typeof refreshAccessToken);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
const [error, setError] = useState("");

useEffect(() => {


     async function getProfile() {
  try {
    setLoading(true);
    setError("");

     const response = await apiFetch(
  "https://dummyjson.com/auth/me",
  user.accessToken,
  refreshAccessToken,
  logout,
  {
    method: "GET",
  }
);

    if (!response.ok) {
      throw new Error("Failed to fetch profile");
    }

    const data = await response.json();
    setProfile(data);

  } catch (err) {
    setError(err.message);

  } finally {
    setLoading(false);
  }
}
getProfile();


}, [user.accessToken, refreshAccessToken]);

 return (
  <div>
    <h1>API PROFILE TEST 123</h1>

    {loading && <p>Loading profile...</p>}

    {error && <p>{error}</p>}

    {profile && (
      <div>
        <h2>Welcome, {profile.firstName}</h2>
        <p>Username: {profile.username}</p>
        <p>Email: {profile.email}</p>
        <img src={profile.image} alt="User profile" />
        
  
      </div>
    )}
      <button
  onClick={async () => {
    try {
      const data = await refreshAccessToken();
      console.log("Refresh successful:", data);
      alert("Access token refreshed successfully!");
    } catch (error) {
      console.log("Refresh error:", error.message);
      alert(error.message);
    }
  }}
>
  Refresh Access Token
</button>
  </div>
);

}



export default ApiProfile;