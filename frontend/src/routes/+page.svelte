<script lang="ts">
  import { onDestroy } from 'svelte';
  import '../app.css'; 
  import Navbar from '../components/Navbar.svelte'; 
  import Header from '../components/Header.svelte';
  import Footer from '../components/Footer.svelte';
  import { user as userStore } from '../stores/authStore'; // Make sure this matches your store's export

  let isAdminLoggedIn = false;
  let username = ''; 

  interface AuthState {
    isLoggedIn: boolean;
    isAdmin: boolean;
    username: string;
  }

  const unsubscribe = userStore.subscribe((state: AuthState) => {
    isAdminLoggedIn = state.isAdmin; 
    username = state.username; 
  });

  onDestroy(() => {
    unsubscribe();
  });
</script>


<Header />
<Navbar />

<main>
  <h1>Welcome to My Art Portfolio</h1>
  {#if username}
    <p>Hello, {username}! Thank you for visiting.</p>
  {:else}
    <p>I'm [Your Name], a passionate digital artist dedicated to creating unique and immersive experiences through art.</p>
  {/if}
  <p>Explore my portfolio, discover my latest works, and find out more about my artistic journey. Your support means everything!</p>
  <p>Your advertisement could be here.</p>

  <img src="/images/examples/Mashle Icon - Lilli.png" alt="A digital artwork representing the character Lilli from Mashle." class="centered-image" />

</main>

<Footer />
