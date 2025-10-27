<script lang="ts">
  import { onMount } from 'svelte';
  import { logout as storeLogout } from '../stores/authStore'; // Import the logout function
  import { goto } from '$app/navigation'; // If using SvelteKit for navigation
  import { user } from '../stores/authStore'; // Import user store to reset user data

  let errorMessage: string = ''; // Error message state

  onMount(() => {
    // Prompt for confirmation when the component mounts
    if (confirm('Are you sure you want to log out?')) {
      handleLogout();
    } else {
      goto('/'); // Redirect to home if not logging out
    }
  });

  async function handleLogout() {
    try {
      await storeLogout(); // Call the logout function from the store
      goto('/'); // Redirect to home page after logout
    } catch (error) {
      errorMessage = 'Error logging out. Please check your connection.'; // Handle network errors
      console.error('Error logging out:', error);
    }
  }
</script>

<main>
  {#if errorMessage}
    <div>{errorMessage}</div>
  {:else}
    <div>Logging you out...</div>
  {/if}
</main>
