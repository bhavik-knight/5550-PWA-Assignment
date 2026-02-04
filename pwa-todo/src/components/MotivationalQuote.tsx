import React, { useEffect, useState } from 'react';

const quotes = [
    "The only way to do great work is to love what you do.",
    "Believe you can and you're halfway there.",
    "Your time is limited, don't waste it living someone else's life.",
    "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    "The future belongs to those who believe in the beauty of their dreams.",
    "It does not matter how slowly you go as long as you do not stop.",
    "Everything you've ever wanted is on the other side of fear.",
    "Hardships often prepare ordinary people for an extraordinary destiny."
];

const MotivationalQuote: React.FC = () => {
    const [quote, setQuote] = useState("");

    useEffect(() => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        setQuote(quotes[randomIndex]);
    }, []);

    return (
        <div style={{
            padding: '20px',
            margin: '20px 0',
            fontStyle: 'italic',
            color: '#666',
            borderLeft: '4px solid #eaeaea',
            fontSize: '0.9rem',
            lineHeight: '1.4'
        }}>
            "{quote}"
        </div>
    );
};

export default MotivationalQuote;
