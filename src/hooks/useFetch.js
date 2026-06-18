import { useState, useEffect } from "react";

export const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [error, setError] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {

        const fetchData = async () => {

            setIsLoading(true)

            try {
                const response = await fetch(url);
                if (! response.ok) {
                    throw new Error(response.statusText)
                }
                const json = await response.json();

                setIsLoading(false)
                setError(null)

                setData(json)
            } catch (err) {
                setError(err.message)
                setIsLoading(false)
            }
        }
        fetchData()
    }, [url])

    return { data, isLoading,error }
}


