export const DEMO_MODE = String(import.meta.env.VITE_DEMO_MODE ?? "true").toLowerCase() === "true";

export const DEMO_CREDENTIALS = {
  email: "admisión@demo.com",
  password: "admision123demo",
};

export const isDemoAuth = () => {
  try {
    const user = JSON.parse(localStorage.getItem("auth_user") || "null");
    return Boolean(user?.demo);
  } catch {
    return false;
  }
};

