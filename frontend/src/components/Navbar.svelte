<script lang="ts">
  import { user } from '../stores/authStore'; // Import user store to reactively display user info
  import { goto } from '$app/navigation'; // If using SvelteKit for navigation

  interface User {
    isLoggedIn: boolean;
    isAdmin: boolean;
    username: string;
  }

  let images: string[] = []; // Array to hold image paths
  let isLoading: boolean = false;
  let loggedInUser: User = { isLoggedIn: false, isAdmin: false, username: '' };
  let menuOpen = false; // State to track burger menu

  $: $user, loggedInUser = $user as User;

  let links = [
    { name: 'Home', path: '/' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Price List', path: '/pricelist' },
    { name: 'About Me', path: '/about' },
  ];

  async function fetchImages() {
    isLoading = true;
    try {
      const response = await fetch('http://localhost:5000/api/gallery');
      if (response.ok) {
        const fetchedImages = await response.json();
        images = fetchedImages.map((image) => image.watermarkedPath);
      } else {
        console.error('Failed to fetch images');
      }
    } catch (error) {
      console.error('Error fetching images:', error);
    } finally {
      isLoading = false;
    }
  }

  async function handleFileUpload(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file = input.files[0];
      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await fetch('http://localhost:5000/api/upload', {
          method: 'POST',
          body: formData,
        });

        if (response.ok) {
          await fetchImages();
        } else {
          console.error('Failed to upload file');
        }
      } catch (error) {
        console.error('Error uploading file:', error);
      }
    }
  }

  function navigateToLogin() {
    window.location.href = '/login';
  }

  function navigateToRegister() {
    window.location.href = '/register';
  }

  function navigateToLogout() {
    goto('/logout');
  }

  fetchImages();
</script>

<!-- Navbar with burger menu toggle -->
<nav class="navbar">

  <button class="burger-menu" on:click={() => menuOpen = !menuOpen}>
    <!-- Hamburger Icon -->
    <span class="bar"></span>
    <span class="bar"></span>
    <span class="bar"></span>
  </button>

  <ul class="nav-links" class:open={menuOpen}>
    {#each links as link}
      <li class="nav-item">
        <a href={link.path} on:click={() => menuOpen = false}>{link.name}</a>
      </li>
    {/each}

    {#if loggedInUser.isAdmin}
      <li class="nav-item">
        <a href="/upload" on:click={() => menuOpen = false}>Upload</a>
      </li>
    {/if}

    <!-- Auth buttons inside the burger menu (visible on smaller screens) -->
    {#if menuOpen}
      {#if loggedInUser.isLoggedIn}
        <li class="nav-item">
          <button class="auth-btn" on:click={navigateToLogout}>Logout</button>
        </li>
      {:else}
        <li class="nav-item">
          <button class="auth-btn" on:click={navigateToLogin}>Login</button>
        </li>
        <li class="nav-item">
          <button class="auth-btn" on:click={navigateToRegister}>Register</button>
        </li>
      {/if}
    {/if}
  </ul>

  <!-- Auth buttons on the right (visible on larger screens) -->
  <div class="auth-buttons">
    {#if loggedInUser.isLoggedIn}
      <button class="auth-btn" on:click={navigateToLogout}>Logout</button>
    {:else}
      <button class="auth-btn" on:click={navigateToLogin}>Login</button>
      <button class="auth-btn" on:click={navigateToRegister}>Register</button>
    {/if}
  </div>
</nav>