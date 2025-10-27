<script lang="ts">
  import axios from 'axios';
  import { onMount } from 'svelte';
  import { user } from '../stores/authStore';
  import { get } from 'svelte/store';

  interface User {
    isLoggedIn: boolean;
    isAdmin: boolean;
    username: string;
    id: string; 
  }

  interface Image {
    filePath: string;
    resizedFilePath: string;
    watermarkedFilePath: string;
    originalFileName: string;
    title: string; 
  }

  let images: Image[] = []; 
  let errorMessage: string | null = null; 
  let watermarkText: string = ''; 
  let imageTitle: string = ''; 
  let loggedInUser: User | null = null; 
  let userId: string = ''; 

  // Fetch images from the server
  const fetchImages = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/gallery'); // Updated endpoint
      images = response.data.map((image: any) => ({
        filePath: image.originalPath,
        resizedFilePath: image.resizedPath,
        watermarkedFilePath: image.watermarkedPath,
        originalFileName: image.original_filename,
        title: image.title || 'Untitled',
      }));
      errorMessage = null;
    } catch (error) {
      console.error('Error fetching images:', error);
      errorMessage = 'Failed to fetch images. Please try again.';
    }
  };

  // Handle file upload
  const handleFileUpload = async (event: Event) => {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const formData = new FormData();
      formData.append('file', file);
      formData.append('userId', userId); // Send user ID (if needed)
      formData.append('watermarkText', watermarkText); // Add watermark text
      formData.append('title', imageTitle); // Add image title

      try {
        const response = await axios.post('http://localhost:5000/api/upload', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        alert(response.data.message);
        fetchImages(); // Refresh images after upload
        imageTitle = ''; 
        (document.getElementById('file-input') as HTMLInputElement).value = ''; // Clear file input
      } catch (error) {
        console.error('Upload error:', error);
        alert('Failed to upload image. Please try again.');
      }
    }
  };

  onMount(() => {
    const currentUser = get(user); 
    if (currentUser && currentUser.isLoggedIn) {
      loggedInUser = currentUser;
      userId = currentUser.id; 
    }
    fetchImages(); // Fetch images on mount
  });
</script>

<main class="image-upload-form"> <!-- Change class to match your styles -->
  <h1>Image Upload</h1>

  <div>
    <!-- File Input Field -->
    <label for="file-input">Choose an Image</label>
    <input 
      type="file" 
      id="file-input" 
      accept="image/*,.gif" 
      on:change={handleFileUpload} 
    />

    <!-- Input for Image Title -->
    <label for="image-title">Enter Image Title</label>
    <input 
      type="text" 
      id="image-title" 
      placeholder="Enter Image Title" 
      bind:value={imageTitle} 
      required 
    />

    <!-- Input for Watermark Text -->
    <label for="watermark-text">Enter Watermark Text</label>
    <input 
      type="text" 
      id="watermark-text" 
      placeholder="Enter Watermark Text" 
      bind:value={watermarkText} 
      required 
    />

    <!-- Error message -->
    {#if errorMessage}
      <p class="error-message">{errorMessage}</p>
    {/if}

    <!-- Display Uploaded Images -->
    <h2>Uploaded Images</h2>
    <ul>
      {#each images as image}
        <li>
          <h3>{image.title}</h3> 
          <img src={image.watermarkedFilePath} alt={image.originalFileName} />
        </li>
      {/each}
      
      <!-- No images found -->
      {#if images.length === 0}
        <p>No images found.</p>
      {/if}
    </ul>
  </div>
</main>
