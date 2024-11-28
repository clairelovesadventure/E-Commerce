"use strict";

(function() {
  window.addEventListener("load", initSidebar);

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
      
      item.addEventListener("click", () => {
        // 移除其他项目的active类
        document.querySelectorAll(".category-item").forEach(item => {
          item.classList.remove("active");
        });
        
        // 添加active类到当前项目
        item.classList.add("active");
        
        // 过滤并显示对应分类的产品
        filterProducts(category.name);
      });
      
      categoryList.appendChild(item);
    });

    // 侧边栏切换功能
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

  function getCategoryData() {
    // 统计每个分类的商品数量
    const categoryCounts = {};
    window.products.forEach(product => {
      categoryCounts[product.category] = (categoryCounts[product.category] || 0) + 1;
    });

    // 返回分类数据，包含图标
    return [
      {
        name: "Electronics",
        icon: "🔌",
        count: categoryCounts["Electronics"] || 0
      },
      {
        name: "Clothing",
        icon: "👕",
        count: categoryCounts["Clothing"] || 0
      },
      {
        name: "Kitchen",
        icon: "🍳",
        count: categoryCounts["Kitchen"] || 0
      },
      {
        name: "Home Appliances",
        icon: "🏠",
        count: categoryCounts["Home Appliances"] || 0
      }
    ];
  }

  function filterProducts(category) {
    const filteredProducts = category === "All" 
      ? window.products 
      : window.products.filter(product => product.category === category);
    
    // 清空现有产品显示
    const productGrid = document.querySelector(".product-grid");
    productGrid.innerHTML = "";
    
    // 显示过滤后的产品
    window.displayProducts(filteredProducts, 0, filteredProducts.length);
  }
})();
