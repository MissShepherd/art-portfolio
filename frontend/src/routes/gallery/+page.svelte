<script lang="ts">
  import { onMount } from 'svelte'; 
  import { user } from '../../stores/authStore'; 
  import '../../app.css'; 
  import Navbar from '../../components/Navbar.svelte'; 
  import Header from '../../components/Header.svelte';
  import Footer from '../../components/Footer.svelte';
  import axios from 'axios'; // Import axios to make HTTP requests

  interface Image {
    title: string;
    originalPath: string;
    resizedPath: string;
    watermarkedPath: string;
  }

  let images: Image[] = []; // Array to hold fetched images
  let errorMessage: string | null = null; // To handle errors
  let isAdminLoggedIn = false;

  // Subscribe to the user store to check admin status
  const unsubscribe = user.subscribe((state) => {
    isAdminLoggedIn = state.isAdmin;
  });

  onMount(() => {
    // Fetch images from the server on component mount
    fetchImages();

    // Cleanup subscription when component is destroyed
    return () => {
      unsubscribe();
    };
  });

  // Fetch images from the server
  const fetchImages = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/gallery'); // Adjust the endpoint as needed
      images = response.data; // Store fetched images
    } catch (error) {
      console.error('Error fetching images:', error);
      errorMessage = 'Failed to fetch images'; // Display error message
    }
  };
</script>
<Header />
<Navbar />

<div class="container">
  <h1>Image Gallery</h1>

  <!-- Display error messages -->
  {#if errorMessage}
    <div class="error">{errorMessage}</div>
  {/if}
  
  <div class="gallery">
    {#each images as image}
      {#if image.watermarkedPath}
        <div class="gallery-item">
          <div class="image-container">
            <img src={image.watermarkedPath} alt={image.title + ' (Watermarked)'} class="gallery-image" />
            <div class="gallery-text">
              <h2>{image.title}</h2>
            </div>
          </div>
        </div>
      {/if}
    {/each}
  </div>  
</div>

<Footer />

