document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const searchButton = document.getElementById('search-button');
  const productGrid = document.querySelector('.product-grid');
  const apiBaseUrl = '/e_commerce/search'; // 搜索 API 的路径

  // 更新产品展示
  function displayProducts(products) {
    productGrid.innerHTML = ''; // 清空当前内容
    if (products.length === 0) {
      productGrid.innerHTML = '<p>No products found.</p>';
      return;
    }
    products.forEach(product => {
      const productDiv = document.createElement('div');
      productDiv.className = 'product-item';

      productDiv.innerHTML = `
        <img src="${product.images[0] || 'default-image.jpg'}" alt="${product.name}" class="product-image">
        <h3 class="product-name">${product.name}</h3>
        <p class="product-price">$${product.price.toFixed(2)}</p>
        <p class="product-category">Category: ${product.category}</p>
        <p class="product-brand">Brand: ${product.brand}</p>
        <p class="product-rating">Rating: ${product.rating || 'N/A'}</p>
        <p class="product-reviews">Reviews: ${product.reviews}</p>
        <p class="product-stock">${product.inStock ? 'In Stock' : 'Out of Stock'}</p>
      `;
      productGrid.appendChild(productDiv);
    });
  }

  // 搜索产品
  async function searchProducts(query, category) {
    try {
      const requestBody = { query: query || null, category: category || null };
      const response = await fetch(apiBaseUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.statusText}`);
      }

      const products = await response.json();
      return products.map(product => ({
        id: product.product_id,
        name: product.product_name,
        price: product.price,
        images: [product.image],
        inStock: product.stock > 0,
        description: product.description || '',
        rating: product.rating || 0,
        reviews: product.reviews || 0,
        brand: product.brand || 'Unknown',
        category: product.category || 'Misc'
      }));
    } catch (error) {
      console.error('Error searching products:', error);
      return [];
    }
  }

  // 执行搜索并更新页面
  async function performSearch() {
    const query = searchInput.value.trim();
    const category = document.getElementById('category-select')?.value; // 如果存在类别选择框
    const products = await searchProducts(query, category);
    displayProducts(products);
  }

  // 绑定事件
  searchButton.addEventListener('click', performSearch);
  searchInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
      performSearch();
    }
  });
});