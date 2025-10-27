<!-- src/components/Header.svelte -->
<script>
  export let imageSrc = '/images/header/Protopliance Tile Regulus tiled-modified.png'; // Default image path
  export let altText = 'Header Image';
</script>

<header class="header">
  <img src={imageSrc} alt={altText} class="header-image" />
</header>