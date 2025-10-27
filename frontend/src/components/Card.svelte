<script>
  export let title;
  export let description;
  export let imageUrl;
  export let price;
</script>

<div class="card">
  <img src={imageUrl} alt={title} />
  <h2>{title}</h2>
  <p>{description}</p>
  <p class="price">{price}</p>
</div>

<style>
.card {
  background: #f9f9f9;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  padding: 10px;
  text-align: center;
}
.card img {
  max-width: 100%;
  border-radius: 5px;
}
h2 {
  color: black; /* Ensure this is visible */
}
p {
  color: black; /* Adjust if needed */
}
.price {
  font-weight: bold;
}
</style>
