

let refreshPromise = null;

export async function apiFetch(
  endpoint,
  accessToken,
  refreshAccessToken,
  logout,
  options = {}
) {
  // First API request
  const response = await fetch(endpoint, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${accessToken}`,
    },
  });

  // Return immediately if the response isn't 401
  if (response.status !== 401) {
    return response;
  }

  // Start only one refresh operation
  if (!refreshPromise) {
    refreshPromise = refreshAccessToken().finally(() => {
      refreshPromise = null;
    });
  }

  let newTokens;

  try {
    // All waiting requests share this Promise
    newTokens = await refreshPromise;

  } catch (error) {
    if (error.status === 401) {
      logout();
      throw new Error(
        "Your session has expired. Please log in again."
      );
    }

    throw new Error(
      "Unable to refresh your session. Please check your internet connection."
    );
  }

  // Retry using the new access token
  const retryResponse = await fetch(endpoint, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${newTokens.accessToken}`,
    },
  });

  if (retryResponse.status === 401) {
    logout();
    throw new Error("Please log in again.");
  }

  return retryResponse;
}
