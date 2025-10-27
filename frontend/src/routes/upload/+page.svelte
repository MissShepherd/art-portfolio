<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation'; // for redirection
  import axios from 'axios';
  import '../../app.css'; 
  import Navbar from '../../components/Navbar.svelte'; 
  import Header from '../../components/Header.svelte';
  import Footer from '../../components/Footer.svelte';
  import { user } from '../../stores/authStore'; // Importing user store

  let errorMessage: string | null = null; 
  let watermarkText: string = ''; 
  let selectedFile: File | null = null; 
  let title: string = ''; 
  let successMessage: string | null = null; 
  let isAdmin: boolean = false; // Track if the user is an admin

  // Function to handle file selection
  const handleFileSelect = (event: Event) => {
    const target = event.target as HTMLInputElement;
    if (target.files && target.files.length > 0) {
      selectedFile = target.files[0]; 
    }
  };

  // Handle file upload
  const handleFileUpload = async () => {
    if (selectedFile) {
      const formData = new FormData();
      formData.append('file', selectedFile);
      formData.append('watermarkText', watermarkText);
      formData.append('title', title);

      try {
        const response = await axios.post('http://localhost:5000/api/upload', formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        });

        successMessage = 'Image uploaded successfully!';
        errorMessage = null;
        resetFields(); // Reset fields after successful upload
      } catch (error) {
        console.error('Error uploading image:', error);
        errorMessage = 'Image upload failed. Please try again.'; // Maintain a generic upload error message
        successMessage = null;
      }
    } else {
      errorMessage = 'Please select an image file to upload.';
    }
  };

  // Reset input fields
  const resetFields = () => {
    selectedFile = null;
    title = '';
    watermarkText = '';
  };

  onMount(() => {
    const unsubscribe = user.subscribe(value => {
      isAdmin = value.isAdmin; // Set isAdmin based on the user's state
      if (!isAdmin) {
        goto('/'); // Redirect to home if not admin
      }
    });

    return () => unsubscribe(); // Cleanup subscription on component destroy
  });
</script>

<Header />
<Navbar />

<main>
  {#if isAdmin}
    <div class="image-upload-form">
      <h1>Upload Your Image</h1>
      <div>
        <label for="title">Image Title</label>
        <input type="text" id="title" bind:value={title} placeholder="Image Title" />
      </div>
      <div>
        <label for="file-upload">Choose an Image</label>
        <input
          type="file"
          id="file-upload"
          accept="image/*"
          on:change={handleFileSelect}
        />
      </div>
      <button on:click={handleFileUpload}>Upload</button>

      {#if errorMessage}
        <div class="error">{errorMessage}</div>
      {/if}

      {#if successMessage}
        <div class="success">{successMessage}</div>
      {/if}
    </div>
  {:else}
    <div class="error">You do not have permission to access this page.</div>
  {/if}
</main>

<Footer />
