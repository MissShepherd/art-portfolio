<script lang="ts">
  import axios from 'axios';
  import { onMount } from 'svelte';

  export let gap: number = 10; // Space between items

  interface Image {
    title: string;
    originalPath: string;
    resizedPath: string;
    watermarkedPath: string;
  }

  let images: Image[] = []; // Array to hold fetched images
  let errorMessage: string | null = null; // To handle errors

  // Fetch images from the server on component mount
  onMount(async () => {
    await fetchImages();
  });

  // Fetch images from the server
  const fetchImages = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/gallery');
      images = response.data; // Adjusted for your response structure
    } catch (error) {
      console.error('Error fetching images:', error);
      errorMessage = 'Failed to fetch images'; // Display error message
    }
  };
</script>

<!-- Display error messages -->
{#if errorMessage}
  <div class="error">{errorMessage}</div>
{/if}

<!-- Display only watermarked images in the gallery -->
<div class="gallery" style="--gallery-gap: {gap}px;">
  {#each images as image}
  <div class="gallery-item">
    <img src={`http://localhost:5000/uploads/watermarked/${image.watermarkedPath}`} alt={image.title} class="gallery-image" />
    <div class="gallery-text">
      <h2>{image.title}</h2>
    </div>
  </div>
{/each}
</div>
