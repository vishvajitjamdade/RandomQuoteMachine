
export const getRandomQuote = async () => {
    try {
        const response = await fetch("https://api.kanye.rest");
        const data = await response.json();
        if (data.quote) {
            return { content: data.quote, author: "Kanye West" }; 
        } else {
            console.log("API returned invalid data");
            return { content: "Could not fetch quote", author: "Unknown" };
        }
    } catch (error) {
        console.log("Error fetching data:", error);
        return { content: "Error fetching quote", author: "Unknown" };
    }
};
