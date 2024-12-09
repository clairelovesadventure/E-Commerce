/**
 * Name: Fengrui Cheng
 * Date: Nov 3, 2024
 * Section: CSE 154 AA
 * This JavaScript file manages the functionality for a product detail page on an e-commerce
 * platform. It handles loading and displaying product details, image management, and cart
 * functionality.
 */

"use strict";

(function () {
  window.addEventListener("load", init);

  function init() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if (productId) {
      loadProductDetails(productId);
    }
    
    // 添加购物车按钮事件监听
    document.querySelector('.addToCartButton').addEventListener('click', addToCart);
  }

  async function loadProductDetails(productId) {
    try {
      // 并行请求基础信息和详情信息
      const [productResponse, productDetailResponse] = await Promise.all([
        fetch(`/e_commerce/products/${productId}`), // 基础信息 API
        fetch(`/e_commerce/products_detail/${productId}`)  // 详情信息 API
      ]);
  
      // 检查响应状态
      if (!productResponse.ok || !productDetailResponse.ok) {
        throw new Error('Product or Product Detail not found');
      }
  
      // 解析 JSON 数据
      const product = await productResponse.json();
      const productDetail = await productDetailResponse.json();
  
      // 解析 images 字段（如果是字符串）
      if (productDetail.images && typeof productDetail.images === 'string') {
        productDetail.images = JSON.parse(productDetail.images);
      }
  
      // 合并基础信息和详情信息
      const fullProductDetails = { ...product, ...productDetail };
  
      // 调用展示函数
      displayProductDetails(fullProductDetails);
    } catch (error) {
      console.error('Error loading product details:', error);
      document.querySelector('.product-detail').innerHTML =
        '<p class="error">Sorry, this product could not be found.</p>';
    }
  }

  function displayProductDetails(product) {
    // 设置商品ID
    document.querySelector('.product-detail').dataset.productId = product.product_id;

    // 设置主图片
    const mainImage = document.getElementById('main-image');
    mainImage.src = product.image || 'default-product-image.jpg';
    mainImage.alt = product.product_name;

    // 设置商品信息
    document.getElementById('product-name').textContent = product.product_name;
    document.getElementById('product-price').textContent = `¥${product.price.toFixed(2)}`;
    document.getElementById('product-description').textContent = product.description || 'No description available';

    // 设置缩略图
    const thumbnailContainer = document.querySelector('.thumbnail-images');
    thumbnailContainer.innerHTML = ''; // 清空旧缩略图
    if (Array.isArray(product.images) && product.images.length > 0) {
      product.images.forEach(image => {
        const thumbnail = document.createElement('img');
        thumbnail.src = image;
        thumbnail.alt = product.product_name;
        thumbnail.classList.add('thumbnail');
        thumbnail.addEventListener('click', () => {
          mainImage.src = image;
        });
        thumbnailContainer.appendChild(thumbnail);
      });
    } else {
      // 如果没有有效的 images，显示占位提示
      thumbnailContainer.innerHTML = '<p>No additional images available</p>';
    }
  }

  function addToCart() {
    const productId = document.querySelector('.product-detail').dataset.productId;
    const quantity = parseInt(document.getElementById('quantity').value);
    
    if (!productId || quantity < 1) {
      alert('Please select a valid quantity');
      return;
    }

    // 获取现有购物车数据
    let cart = JSON.parse(sessionStorage.getItem('cart') || '[]');
    // 检查商品是否已在购物车中
    if (cart[productId]) {
      // 如果商品已存在，增加数量
      cart[productId].quantity += quantity;
    } else {
      // 如果商品不存在，添加新的商品条目
      cart[productId] = {
        productName: productName, // 假设 productName 已定义
        productPrice: productPrice, // 假设 productPrice 已定义
        quantity: quantity
      };
    }

    // 保存更新后的购物车数据
    sessionStorage.setItem('cart', JSON.stringify(cart));
    window.updateCartCount();
  }
})();