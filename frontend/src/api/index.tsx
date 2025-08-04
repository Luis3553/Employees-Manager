import { Notification, toaster } from "rsuite";
import { BASE_URL } from "../pages/constants";
import { useAuth } from "../auth";

const checkResponse = async (response: Response) => {
    try {
        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.message);
        }
        let data = await response.json();
        return data;
    } catch (error) {
        console.error("Error handling response:", error);
        toaster.push(<Notification type="error" header={`${error}`} />, { placement: "bottomEnd" });
        return null;
    }
};

export const create = async (path: string, body: any, token: string) => {
    let response = await fetch(`${BASE_URL}${path}`, {
        method: "POST",
        body: JSON.stringify(body),
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });
    return await checkResponse(response);
};

export const get = async (path: string, token: string) => {
    let response = await fetch(`${BASE_URL}${path}`, {
        method: "GET",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });
    return await checkResponse(response);
};

export const deletes = async (path: string, token: string) => {
    let response = await fetch(`${BASE_URL}${path}`, {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
    });
    return await checkResponse(response);
};

export const update = async (path: string, body: any, token: string) => {
    let response = await fetch(`${BASE_URL}${path}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(body),
    });
    return await checkResponse(response);
};
