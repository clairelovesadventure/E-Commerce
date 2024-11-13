# **E-commerce Platform API Documentation**

This API supports key functionalities for an e-commerce platform, including user registration, authentication, product management, cart operations, and order processing. Each endpoint is designed to handle common tasks for an online store, like adding products to a cart, viewing cart details, checking out, and viewing order history. The API ensures secure access with login requirements and robust error handling.

## **User Registration**

**Request Format:** /api/auth/register

**Request Type:** POST

**Returned Data Format**: JSON

**Description:** Registers a new user on the platform.

**Example Request:**

```json
{

 "username": "newuser",

 "password": "password123",

 "email": "newuser@example.com"

}
```

**Example Response:**

```json
{

 "message": "User registered successfully"

}
```

**Error Handling:**

**400 Bad Request:** Username or email already exists.

```json
{

 "error": "Username already exists. Please choose a different username."

}
```

## **User Login**

**Request Format:** /api/auth/login

**Request Type:** POST

**Returned Data Format**: JSON

**Description:** Authenticates an existing user.

**Example Request:**

```json
{

 "username": "existinguser",

 "password": "password123"

}
```

**Example Response:**

```json
{

 "message": "Login successful",

 "token": "jwt_token"

}
```

**Error Handling:**

**401 Unauthorized:** Invalid username or password.

```json
{

 "error": "Invalid username or password"

}
```

## **Get All Products**

**Request Format:** /api/products

**Request Type:** GET

**Returned Data Format**: JSON

**Description:** Retrieves a list of all available products.

**Example Request:**

/api/products

**Example Response:**

```json
[

 {

  "product_id": 1,

  "product_name": "Laptop",

  "price": 999.99,

  "stock": 50,

  "description": "High-performance laptop"

 },

 {

  "product_id": 2,

  "product_name": "Smartphone",

  "price": 599.99,

  "stock": 200,

  "description": "Latest model smartphone"

 }

]
```

**Error Handling:**

**500 Internal Server Error:** Unable to retrieve products.

```json
{

 "error": "Failed to retrieve products"

}
```

## **Get Product Details**

**Request Format:** /api/products/{product_id}

**Request Type:** GET

**Returned Data Format**: JSON

**Description:** Retrieves details of a specific product by ID.

**Example Request:**

/api/products/1

**Example Response:**

```json
{

 "product_id": 1,

 "product_name": "Laptop",

 "price": 999.99,

 "stock": 50,

 "description": "High-performance laptop"

}
```

**Error Handling:**

**404 Not Found:** Product ID does not exist.

```json
{

 "error": "Product not found"

}
```

## **Add Item to Cart**

**Request Format:** /api/cart

**Request Type:** POST

**Returned Data Format**: JSON

**Description:** Adds a product to the user’s cart.

**Example Request:**

```json
{

 "product_id": 1,

 "quantity": 2

}
```

**Example Response:**

```json
{

 "message": "Item added to cart successfully"

}
```

**Error Handling:**

**400 Bad Request:** Invalid product ID or quantity.

```json
{

 "error": "Invalid product ID or quantity"

}
```

## **View Cart**

**Request Format:** /api/cart

**Request Type:** GET

**Returned Data Format**: JSON

**Description:** Retrieves all items in the user’s cart.

**Example Request:**

/api/cart

**Example Response:**

```json
{

 "items": [

  {

   "product_id": 1,

   "product_name": "Laptop",

   "price": 999.99,

   "quantity": 1

  },

  {

   "product_id": 2,

   "product_name": "Smartphone",

   "price": 599.99,

   "quantity": 3

  }

 ]

}
```

**Error Handling:**

​	•	**500 Internal Server Error:** Unable to retrieve cart items.

```json
{

 "error": "Failed to retrieve cart items"

}
```

## **Create Order**

**Request Format:** /api/orders

**Request Type:** POST

**Returned Data Format**: JSON

**Description:** Submits an order based on the current user’s cart items.

**Example Request:**

/api/orders

**Example Response:**

```json
{

 "order_id": 123,

 "total_price": 2199.96,

 "order_date": "2024-11-03"

}
```

**Error Handling:**

**400 Bad Request:** Cart is empty or invalid data.

```json
{

 "error": "Cart is empty or invalid data provided"

}
```

## **View Order History**

**Request Format:** /api/orders

**Request Type:** GET

**Returned Data Format**: JSON

**Description:** Retrieves all past orders for the logged-in user.

**Example Request:**

/api/orders

**Example Response:**

```json
[

 {

  "order_id": 123,

  "total_price": 2199.96,

  "order_date": "2024-11-03",

  "items": [

   {

		"product_id": 1,

		"product_name": "Laptop",

		"price": 999.99,

		"quantity": 1

   },

   {

		"product_id": 2,

		"product_name": "Smartphone",

		"price": 599.99,

		"quantity": 2

   }

  ]

 }

]
```

**Error Handling:**

**500 Internal Server Error:** Unable to retrieve order history.

```json
{

 "error": "Failed to retrieve order history"

}
```
