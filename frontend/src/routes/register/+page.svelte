<script>
  import '../../app.css'; 
  import Navbar from '../../components/Navbar.svelte'; 
  import Header from '../../components/Header.svelte';
  import Footer from '../../components/Footer.svelte';
  import Register from '../../components/Register.svelte';
</script>

<Header />
<Navbar />

<main>
  <h1>Create an Account</h1>
  <p>Fill in the form below to register a new account.</p>
  <Register />
</main>

<Footer />