import { useState, useEffect } from "react";
import "./index.css";
import { getRandomQuote } from "./getRandomQuote";

const QuoteBox = () => {
    const [quote, setQuote] = useState("Loading quote...");
    const [author, setAuthor] = useState("");

    const fetchQuote = async () => {
        const data = await getRandomQuote();
        setQuote(data.content);
        setAuthor(data.author || "Unknown");

        // Generate random RGB color
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);

        const bgColor = `rgb(${r}, ${g}, ${b})`;
       
        const textColor = (r*0.299 + g*0.587 + b*0.114) > 186 ? "#000" : "#fff";

        
        const box = document.getElementById("quote-box");
        box.style.backgroundColor = bgColor;
        document.getElementById("quote").style.color = textColor;
        document.getElementById("quote-author").style.color = textColor;

        const button = document.getElementById("new-quote");
        button.style.color = textColor;
        button.style.backgroundColor = `${textColor}33`; 
    };

    useEffect(() => {
        fetchQuote();
    }, []);

    return (
        <div id="quote-box">
            <div id="quote-data">
                <span id="quote">{quote}</span><br /><br />
                <div id="quote-author">
                    <span>{author}</span>
                </div>
                <button id="new-quote" onClick={fetchQuote}>New Quote</button>
            </div>
        </div>
    );
};

export default QuoteBox;
