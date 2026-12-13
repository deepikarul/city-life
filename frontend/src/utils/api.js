export class ApiError extends Error {
  constructor(message, status = 0, fields = {}) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.fields = fields;
  }
}

async function request(path, { method = "GET", body } = {}) {
  const options = { method, headers: {}, credentials: "same-origin" };
  if (body !== undefined) {
    options.headers["Content-Type"] = "application/json";
    options.body = JSON.stringify(body);
  }

  let response;
  try {
    response = await fetch(path, options);
  } catch {
    throw new ApiError("Could not reach the server. Please try again.");
  }

  if (response.status === 204) {
    return null;
  }

  let data = null;
  try {
    data = await response.json();
  } catch {
  }

  if (!response.ok) {
    throw new ApiError(
      data?.error ?? `Something went wrong (${response.status}).`,
      response.status,
      data?.fields
    );
  }
  return data;
}

export const fetchCurrentUser = async () =>
  (await request("/api/auth/me")).user;

export const login = async (email, password) =>
  (
    await request("/api/auth/login", {
      method: "POST",
      body: { email, password },
    })
  ).user;

export const register = async (email, password) =>
  (
    await request("/api/auth/register", {
      method: "POST",
      body: { email, password },
    })
  ).user;

export const logout = () => request("/api/auth/logout", { method: "POST" });

/** events */

export const fetchEvents = async () => (await request("/api/events")).events;

export const createEvent = async (fields) =>
  (await request("/api/events", { method: "POST", body: fields })).event;

export const updateEvent = async (id, changes) =>
  (await request(`/api/events/${id}`, { method: "PATCH", body: changes }))
    .event;

export const deleteEvent = (id) =>
  request(`/api/events/${id}`, { method: "DELETE" });
