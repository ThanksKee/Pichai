import React, { useState } from 'react';

function RandomJoke() {
  const [joke, setJoke] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchJoke = async () => {
    setLoading(true);
    setError(null);
    setJoke(null);
    try {
      const response = await fetch('https://official-joke-api.appspot.com/random_joke');
      if (!response.ok) throw new Error('Failed to fetch joke.');
      const data = await response.json();
      setJoke(data);
    } catch (err) {
      setError('Could not fetch a joke. Please try again!');
    }
    setLoading(false);
  };

  return (
    <div style={{
      border: '1px solid #90caf9',
      borderRadius: 8,
      padding: 16,
      margin: 8,
      width: 350,
      textAlign: 'center',
      background: '#e3f2fd'
    }}>
      <h3>Random Joke Generator</h3>
      <button onClick={fetchJoke} style={{ marginBottom: 12 }}>
        Get a Random Joke
      </button>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      {joke && (
        <div>
          <p style={{ fontWeight: 'bold' }}>{joke.setup}</p>
          <p>{joke.punchline}</p>
        </div>
      )}
    </div>
  );
}

export default RandomJoke;