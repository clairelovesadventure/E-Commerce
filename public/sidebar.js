"use strict";

(function () {
  // 页面加载时初始化侧边栏
  window.addEventListener("load", () => {
    fetchProducts()
      .then(products => {
        window.products = products; // 将产品数据存储在全局
        initSidebar(); // 初始化侧边栏
      })
      .catch(error => console.error("Failed to fetch products:", error));
  });

  /**
   * 异步获取产品数据
   * @returns {Promise<Array>} 返回包含产品数据的数组
   */
  async function fetchProducts() {
    try {
      const response = await fetch('/e_commerce/products');
      if (!response.ok) {
        throw new Error(`Failed to fetch products: ${response.statusText}`);
      }
      return await response.json(); // 返回产品数据
    } catch (error) {
      console.error("Error fetching products:", error);
      return []; // 如果出错，返回空数组
    }
  }

  /**
   * 初始化侧边栏
   */
  function initSidebar() {
    const categoryList = document.querySelector(".category-list");
    const categories = getCategoryData();

    // 渲染分类列表
    categories.forEach(category => {
      const item = document.createElement("li");
      item.className = "category-item";
      item.innerHTML = `
        <span class="category-icon">${category.icon}</span>
        ${category.name}
        <span class="category-count">${category.count}</span>
      `;

      // 点击分类项，过滤产品
      item.addEventListener("click", () => {
        document.querySelectorAll(".category-item").forEach(item => {
          item.classList.remove("active"); // 移除其他项的激活状态
        });
        item.classList.add("active"); // 当前项设为激活状态
        filterProducts(category.name); // 过滤并显示产品
      });

      categoryList.appendChild(item);
    });

    // 侧边栏切换逻辑
    const sidebar = document.querySelector('.sidebar');
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const mainContainer = document.querySelector('.main-container');

    if (sidebarToggle) {
      sidebarToggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
      });

      // 点击主内容区域时关闭侧边栏
      mainContainer.addEventListener('click', (e) => {
        if (sidebar.classList.contains('active') &&
            !sidebar.contains(e.target) &&
            !sidebarToggle.contains(e.target)) {
          sidebar.classList.remove('active');
        }
      });
    }
  }

  /**
   * 获取分类数据
   * @returns {Array} 包含分类名称、图标和商品数量的数组
   */
  function getCategoryData() {
    if (!Array.isArray(window.products)) {
      console.error("window.products is not an array or is undefined");
      return []; // 数据无效，返回空数组
    }

    // 统计每个分类的商品数量
    const categoryCounts = window.products.reduce((acc, product) => {
      acc[product.category] = (acc[product.category] || 0) + 1;
      return acc;
    }, {});

    // 动态生成分类数据
    return Object.entries(categoryCounts).map(([name, count]) => ({
      name,
      icon: getCategoryIcon(name), // 根据分类动态生成图标
      count
    }));
  }

  /**
   * 根据分类名称返回对应的图标
   * @param {string} categoryName 分类名称
   * @returns {string} 分类图标
   */
  function getCategoryIcon(categoryName) {
    const icons = {
      'Electronics': '🔌',
      'Fashion': '👔',
      'Home & Living': '🏠',
      'Sports & Outdoors': '⚽',
      'All': '🏪'
    };
    return icons[categoryName] || '📦';
  }

  /**
   * 过滤产品并渲染
   * @param {string} category 分类名称
   */
  function filterProducts(category) {
    const filteredProducts = category === "All"
      ? window.products
      : window.products.filter(product => product.category === category);

    const productGrid = document.querySelector(".product-grid");
    productGrid.innerHTML = ""; // 清空现有产品显示

    if (filteredProducts.length === 0) {
      productGrid.innerHTML = "<p>No products available in this category.</p>";
      return;
    }

    // 渲染筛选后的产品
    filteredProducts.forEach(product => {
      const productCard = document.createElement("div");
      productCard.className = "product-card";
      productCard.innerHTML = `
        <img src="${product.image}" alt="${product.product_name}" class="product-image">
        <div class="product-info">
          <h3 class="product-name">${product.product_name}</h3>
          <p class="product-price">$${product.price.toFixed(2)}</p>
          <div class="product-rating">
            <span class="rating">★ ${product.rating}</span>
            <span class="reviews">(${product.reviews} reviews)</span>
          </div>
          <button class="add-to-cart-btn" data-product-id="${product.product_id}">
            Add to Cart
          </button>
        </div>
      `;
      productGrid.appendChild(productCard);
    });

    // 重新绑定事件监听器
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    addToCartButtons.forEach(button => {
      button.addEventListener('click', function(event) {
        const productId = event.target.dataset.productId;
        // 这里添加购物车逻辑
        console.log('Adding product to cart:', productId);
      });
    });
  }
})();