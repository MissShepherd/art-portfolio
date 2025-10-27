<script lang="ts">
  import { onDestroy } from 'svelte'; // Import onDestroy
  import { createEventDispatcher } from 'svelte';
  import { user } from '../stores/authStore'; // Import user store

  interface User {
    isLoggedIn: boolean;
    isAdmin: boolean;
    username: string;
  }

  let loggedInUser: User = { isLoggedIn: false, isAdmin: false, username: '' };
  let username = ''; // Holds the username input
  let password = ''; // Holds the password input
  let isLoading = false; // Loading state for the button
  let errorMessage = ''; // Captures any login errors

  const dispatch = createEventDispatcher();

  // Subscribe to the user store
  const unsubscribe = user.subscribe(auth => {
    loggedInUser = auth; // Update loggedInUser whenever the store changes
  });

  // Function to handle login form submission
  const handleLogin = async () => {
    isLoading = true; // Set loading state
    errorMessage = ''; // Reset error message

    // Basic validation for username and password
    if (username.trim().length === 0 || password.trim().length === 0) {
      errorMessage = 'Username and password cannot be empty.';
      isLoading = false; // Reset loading state immediately after setting the error
      return;
    }

    try {
      // Simulated admin check (replace with real authentication logic)
      const isAdmin = (username === 'admin' && password === 'password'); // Example check

      // Dispatch the loginSuccess event with username and isAdmin status
      dispatch('loginSuccess', { username, isAdmin });

      // Simulate updating the user store (implement your store logic here)
      loggedInUser.isLoggedIn = true;
      loggedInUser.isAdmin = isAdmin;
      loggedInUser.username = username;

      username = ''; // Reset username input after successful login
      password = ''; // Reset password input after successful login
    } catch (error) {
      console.error('Login error:', error); // Log the error for debugging
      errorMessage = 'Login failed. Please try again.'; // Handle error
    } finally {
      isLoading = false; // Reset loading state
    }
  };

  // Clean up the subscription
  onDestroy(() => {
    unsubscribe();
  });

  // Handle image upload after login
  const handleFileUpload = async (event) => {
    const file = event.target.files[0]; // Get the file from the input

    if (!file) {
      alert('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);
    formData.append('userId', loggedInUser.username); // Pass the username as userId

    // Include additional data for watermark
    formData.append('watermarkText', '© LilliCherryArt'); // Example watermark text
    formData.append('watermarkPlacement', JSON.stringify({
      position: 'bottom-right', // Example position
      offsetX: 10,              // X offset in pixels
      offsetY: 10               // Y offset in pixels
    }));

    try {
      const response = await fetch('http://localhost:5000/api/upload', {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        const result = await response.json();
        console.log('File uploaded successfully', result);
      } else {
        console.error('Failed to upload file');
      }
    } catch (error) {
      console.error('Error uploading file:', error);
    }
  };
</script>

<!-- HTML Structure for Login Form -->
<form on:submit|preventDefault={handleLogin} class="login-form">
  <div>
    <input
      type="text"
      bind:value={username}
      placeholder="Username"
      required
      aria-label="Username"
    />
  </div>

  <div>
    <input
      type="password"
      bind:value={password}
      placeholder="Password"
      required
      aria-label="Password"
    />
  </div>

  <div>
    <button type="submit" disabled={isLoading}>
      {isLoading ? 'Logging in...' : 'Login'}
    </button>
  </div>

  <!-- Error message -->
  {#if errorMessage}
    <p class="error" aria-live="assertive">{errorMessage}</p>
  {/if}
  <div class="form-footer">
    <a href="/register">Don't have an account? Register here.</a>
  </div>
</form>
