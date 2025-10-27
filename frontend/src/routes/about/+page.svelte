<script>
  import '../../app.css'; 
  import Navbar from '../../components/Navbar.svelte'; 
  import Header from '../../components/Header.svelte';
  import Footer from '../../components/Footer.svelte';

  const links = [
    {
      name: "Art Channel",
      url: "https://t.me/LilliCherryArt",
      icon: "https://i.ibb.co/yqwyM5t/icons8-paint-palette-100.png"
    },
    {
      name: "Toyhouse",
      url: "https://toyhou.se/LilliCherry",
      icon: "https://i.ibb.co/k0KvnPq/icons8-art-book-100.png"
    },
    {
      name: "Ko-fi",
      url: "https://ko-fi.com/lillicherry",
      icon: "https://i.ibb.co/LgX3PsQ/icons8-ko-fi-100.png"
    },
    {
      name: "Instagram",
      url: "https://www.instagram.com/smoldroplet",
      icon: "https://i.ibb.co/m5G3RbX/icons8-instagram-100.png"
    },
    {
      name: "Twitter",
      url: "http://twitter.com/smoldroplet",
      icon: "https://i.ibb.co/wdnRWZJ/icons8-twitter-circled-100.png"
    },
    {
      name: "Bluesky",
      url: "https://bsky.app/profile/lillicherry.bsky.social",
      icon: "https://i.ibb.co/37L2YM5/icons8-clouds-100.png"
    },
    {
      name: "DeviantArt",
      url: "https://www.deviantart.com/lillicherry",
      icon: "https://i.ibb.co/tDTNKRr/icons8-deviantart-100.png"
    },
    {
      name: "Fur Affinity",
      url: "https://www.furaffinity.net/user/lillicherry/",
      icon: "https://i.ibb.co/BfqbtgG/icons8-fur-affinity-is-the-internet-s-largest-online-gallery-for-art-work-72.png"
    },
  ];
</script>

<Header />
<Navbar />

<div class="about-me">
  <h1>About Me</h1>
  <p>Hi! I'm [Your Name]. I'm passionate about [your interests or profession].</p>

  <div class="links">
    {#each links as { name, url, icon }}
      <a class="link" href={url} target="_blank" rel="noopener noreferrer">
        <img src={icon} alt={`${name} icon`} />
        {name}
      </a>
    {/each}
  </div>
</div>
<Footer />