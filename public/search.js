document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('search-input');
  const searchButton = document.getElementById('search-button');
  const productGrid = document.querySelector('.product-grid');
  const apiBaseUrl = '/e_commerce/search'; // 搜索 API 的路径

  // 保存原始的产品数据
  let originalProducts = null;

  // 更新产品展示
  function displayProducts(products) {
    productGrid.innerHTML = ''; // 清空当前内容
    if (products.length === 0) {
      productGrid.innerHTML = '<p>No products found.</p>';
      return;
    }
    products.forEach(product => {
      const productCard = document.createElement('div');
      productCard.className = 'product-card';

      productCard.innerHTML = `
        <img src="${product.images[0]}" alt="${product.name}" class="product-image">
        <div class="product-info">
          <h3 class="product-name">${product.name}</h3>
          <p class="product-price">$${product.price.toFixed(2)}</p>
          <div class="product-rating">
            <span class="rating">★ ${product.rating}</span>
            <span class="reviews">(${product.reviews} reviews)</span>
          </div>
          <button class="add-to-cart-btn" data-product-id="${product.id}">
            Add to Cart
          </button>
        </div>
      `;
      
      productGrid.appendChild(productCard);
    });

    // 重新绑定购物车按钮事件
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
      button.addEventListener('click', function(event) {
        const productId = event.target.dataset.productId;
        console.log('Adding product to cart:', productId);
      });
    });
  }

  // 搜索产品
  async function searchProducts(query) {
    if (!query && originalProducts) {
      return originalProducts;
    }

    try {
      const requestBody = { query: query || '' };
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
      const formattedProducts = products.map(product => ({
        id: product.product_id,
        name: product.product_name,
        price: product.price,
        images: [product.image],
        rating: product.rating || 0,
        reviews: product.reviews || 0
      }));

      if (!query) {
        originalProducts = formattedProducts;
      }

      return formattedProducts;
    } catch (error) {
      console.error('Error searching products:', error);
      return originalProducts || [];
    }
  }

  // 执行搜索并更新页面
  async function performSearch() {
    const query = searchInput.value.trim();
    const products = await searchProducts(query);
    displayProducts(products);
  }

  // 绑定事件
  searchButton.addEventListener('click', performSearch);
  searchInput.addEventListener('keyup', (event) => {
    if (event.key === 'Enter') {
      performSearch();
    }
  });

  // 初始化：获取并缓存所有产品
  searchProducts('');
});