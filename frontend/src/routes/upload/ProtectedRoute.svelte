<script>
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { isAdmin } from '../stores/authStore'; // Adjust the path as needed

  onMount(() => {
      if (!isAdmin()) {
          goto('/403'); // Redirect to a forbidden access page if not admin
      }
  });
</script>

<slot /> <!-- Renders the protected content -->
