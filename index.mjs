const NASA_API_KEY = 'MbqpxpOfteUsecUVjtioLkRZhtSGxvOSIrm6uUjM';
const gallery = document.getElementById('gallery');
const loadBtn = document.getElementById('load-btn');

async function loadImage() {
  gallery.innerHTML = 'Loading...';
  gallery.style.textAlign = 'center';

  try {
    const res = await axios.get(`https://api.nasa.gov/planetary/apod?api_key=${NASA_API_KEY}&count=1`);
    const img = res.data[0];
    renderImage(img);
  } catch (err) {
    console.error('Error loading image:', err);
    gallery.innerHTML = '<p>Failed to load image.</p>';
  }
}

