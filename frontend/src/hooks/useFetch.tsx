import debounce from "debounce";
import { useEffect, useState } from "react";
import { BASE_URL } from "../pages/constants";

export const useFetch = <T extends unknown>(endpoint: string | null, token: string) => {
    const [data, setData] = useState<T>(null as T);
    const [isLoading, setIsLoading] = useState(true);

    const fetchWithSearch = debounce(async (search: string) => {
        if (!endpoint) {
            setIsLoading(false);
            return null;
        }
        setIsLoading(true);
        try {
            const response = await fetch(`${BASE_URL}${endpoint}?search=${search}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                credentials: "same-origin",
            });
            if (!response.ok) {
                throw new Error("Failed to fetch data");
            }
            const data = await response.json();
            setData(data);
        } catch (error) {
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    }, 500);

    useEffect(() => {
        fetchWithSearch("");
    }, []);

    return { isLoading, data, refetchWithSearch: fetchWithSearch, setData };
};
