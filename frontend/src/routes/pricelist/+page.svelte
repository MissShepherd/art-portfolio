<script>
  import '../../app.css'; 
  import Navbar from '../../components/Navbar.svelte'; 
  import Header from '../../components/Header.svelte';
  import Card from '../../components/Card.svelte';
  import Footer from '../../components/Footer.svelte';
</script>

<Header />
<Navbar />

<main>
  <h1>Art Commissions</h1>

  <div class="card-container">
    <Card
      title="Icons"
      description="A simple icon of your character."
      imageUrl="https://i.ibb.co/nrVXXSX/Mashle-Icon-Lilli.png"
      price="$15.00"
    />
    <Card
      title="Headshot"
      description="A detailed headshot of your character."
      imageUrl="https://i.ibb.co/gmzcJRH/Spaceisawesome-Headshot.png"
      price="$15.00"
    />
    <Card
      title="Halfbody"
      description="A halfbody illustration capturing your character's features."
      imageUrl="https://i.ibb.co/D9m2NT9/XOTM-Neo.png"
      price="$25.00"
    />
    <Card
      title="Fullbody"
      description="A complete fullbody drawing of your character."
      imageUrl="https://i.ibb.co/5cByz4C/Price-for-Rei-Nekinian.png" 
      price="$30.00"
    />  
    <Card
      title="Stickers"
      description="Custom stickers of your character."
      imageUrl="https://i.ibb.co/1mvKL6m/B2-Wolle.png"
      price="$5.00 each"
    />
    <Card
      title="Animation"
      description="An animation for your character design."
      imageUrl="https://i.ibb.co/tZxrzpC/Lamb-Idle-Renus-gif.gif"
      price="$5.00 per frame"
    />
  </div>
</main>

<Footer />
