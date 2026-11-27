import api from "../api/axios";

export interface LoginData {
    username: string;
    password: string;
}

export async function login(data: LoginData) {
    const response = await api.post("/auth/login", data);
    return response.data;
}

export async function getCurrentUser(token: string) {
    const response = await api.get("/auth/me", {
        headers: {
            Authorization: `Bearer ${token}`,
        },
    });

    return response.data;
}