// Fetch Products Function
async function fetchProducts() {
  try {
    const res = await fetch("https://dummyjson.com/products");
    const data = await res.json();
    displayProducts(data.products);
  } catch (error) {
    console.error("Error fetching products:", error);
  }
}

// Display Products in HTML
function displayProducts(products) {
  const container = document.getElementById("productContainer");
  container.innerHTML = "";

  products.forEach(product => {
    const discount = ((product.discountPercentage) || 0).toFixed(2);

    const productCard = `
      <div class="product-card">
        <img src="${product.thumbnail}" alt="${product.title}">
        <div class="category">${product.category.toUpperCase()}</div>
        <div class="title">${product.title}</div>
        <div class="rating">${product.rating} ★</div>
        <div class="price">
          $${product.price}
          <span class="old-price">$${(product.price + (product.price * discount / 100)).toFixed(2)}</span>
          <span class="discount">${discount}% OFF</span>
        </div>
      </div>
    `;
    container.innerHTML += productCard;
  });
}

// Search Filter
document.getElementById("searchInput").addEventListener("input", async (e) => {
  const query = e.target.value.toLowerCase();
  const res = await fetch(`https://dummyjson.com/products/search?q=${query}`);
  const data = await res.json();
  displayProducts(data.products);
});

// Load products on page load
fetchProducts();        
