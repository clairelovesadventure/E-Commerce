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
    const pathParts = window.location.pathname.split('/');
    const productId = pathParts[pathParts.length - 1];
    if (productId) {
      loadProductDetails(productId);
    }
    
    // 添加购物车按钮事件监听
    document.querySelector('.addToCartButton').addEventListener('click', addToCart);
  }

  async function loadProductDetails(productId) {
    try {
      const response = await fetch(`/api/products_detail/${productId}`);
      if (!response.ok) {
        throw new Error('Product not found');
      }
      const product = await response.json();
      displayProductDetails(product);
    } catch (error) {
      console.error('Error loading product details:', error);
      document.querySelector('.product-detail').innerHTML = 
        '<p class="error">Sorry, this product could not be found.</p>';
    }
  }

  function displayProductDetails(product) {
    // 设置商品ID
    document.querySelector('.product-detail').dataset.productId = product.id;
    
    // 设置主图片
    const mainImage = document.getElementById('main-image');
    mainImage.src = product.image_url || 'default-product-image.jpg';
    mainImage.alt = product.name;

    // 设置商品信息
    document.getElementById('product-name').textContent = product.name;
    document.getElementById('product-price').textContent = `¥${product.price.toFixed(2)}`;
    document.getElementById('product-description').textContent = product.description;

    // 设置缩略图
    if (product.images && product.images.length > 0) {
      const thumbnailContainer = document.querySelector('.thumbnail-images');
      thumbnailContainer.innerHTML = '';
      product.images.forEach(image => {
        const thumbnail = document.createElement('img');
        thumbnail.src = image;
        thumbnail.alt = product.name;
        thumbnail.classList.add('thumbnail');
        thumbnail.addEventListener('click', () => {
          mainImage.src = image;
        });
        thumbnailContainer.appendChild(thumbnail);
      });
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
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // 检查商品是否已在购物车中
    const existingItem = cart.find(item => item.productId === productId);
    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({
        productId: productId,
        quantity: quantity
      });
    }

    // 保存更新后的购物车数据
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // 显示成功消息
    alert('Product added to cart successfully!');
  }
})();