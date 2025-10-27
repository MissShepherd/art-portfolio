const API_URL = 'http://localhost:5000/api'; // Centralize the API URL

// Fetch gallery images
export async function fetchGallery() {
  const response = await fetch(`${API_URL}/images`);
  if (!response.ok) {
    throw new Error('Failed to fetch gallery images');
  }

  return response.json();
}

// Upload image
export async function uploadImage(formData, token) {
  const response = await fetch(`${API_URL}/upload`, {
    method: 'POST',
    body: formData,
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  if (!response.ok) {
    throw new Error('Image upload failed');
  }

  return response.json(); // Returns paths of uploaded and processed images
}
