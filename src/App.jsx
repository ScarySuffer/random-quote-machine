import React, { useEffect, useState } from 'react';

const API_URL = 'https://api.freecodecamp.org/quotes/random';

const QuoteMachine = () => {
  const [quote, setQuote] = useState({ text: '', author: '' });

  const fetchNewQuote = () => {
    fetch(API_URL)
      .then(response => response.json())
      .then(data => {
        setQuote({
          text: data.quote,
          author: data.author,
        });
      })
      .catch(error => console.error('Error fetching quote:', error));
  };

  useEffect(() => {
    fetchNewQuote();
  }, []);

  const tweetUrl = `https://twitter.com/intent/tweet?hashtags=quotes&text="${encodeURIComponent(quote.text)}" - ${encodeURIComponent(quote.author)}`;

  return (
    <div id="quote-box">
      <div id="text">"{quote.text}"</div>
      <div id="author">- {quote.author}</div>
      <div className="buttons">
        <button id="new-quote" onClick={fetchNewQuote}>
          New Quote
        </button>
        <a id="tweet-quote" href={tweetUrl} target="_blank" rel="noopener noreferrer">
          Tweet Quote
        </a>
      </div>
    </div>
  );
};

export default QuoteMachine;