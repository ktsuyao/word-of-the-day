const apiKey = '4xc5y0xscd1q3rxm43yuv1alg9jaui1sq9bdaj7f0xtq241fn'; // Replace with your Wordnik API key

async function fetchWordOfTheDay() {
  try {
    const response = await fetch(`https://api.wordnik.com/v4/words.json/wordOfTheDay?api_key=${apiKey}`);
    const data = await response.json();

    document.getElementById('word').textContent = data.word || 'N/A';
    document.getElementById('definition').textContent = data.definitions?.[0]?.text || 'No definition found.';
    document.getElementById('example').textContent = data.examples?.[0]?.text || 'No example available.';
  } catch (error) {
    document.getElementById('word').textContent = 'Error';
    document.getElementById('definition').textContent = 'Could not fetch definition.';
    document.getElementById('example').textContent = 'Try again later.';
    console.error('Fetch error:', error);
  }
}

fetchWordOfTheDay();
