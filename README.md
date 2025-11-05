# E-Commerce Platform

A full-stack e-commerce web application built with modern web technologies. This project provides a complete online shopping experience with user authentication, product browsing, shopping cart functionality, and order management.

## 🚀 Features

### Core Features
- **User Authentication**: Secure user registration and login system
- **Product Catalog**: Browse and search through a comprehensive product inventory
- **Product Details**: View detailed information about individual products
- **Shopping Cart**: Add, update, and remove items from your cart
- **Order Management**: Complete purchases and view order history
- **Search & Filter**: Advanced search functionality to find products quickly
- **Responsive Design**: Modern, user-friendly interface that works across devices

### Additional Features
- **Bulk Purchase**: Add multiple items to cart and checkout at once
- **User Registration**: Create new user accounts with email validation
- **Product Stock Management**: Real-time inventory tracking
- **Order Confirmation**: Unique confirmation codes for each transaction
- **Layout Toggle**: Switch between different product display layouts (grid/list)

## 🛠️ Technology Stack

### Frontend
- **HTML5**: Semantic markup for better accessibility
- **CSS3**: Modern styling with Flexbox and Grid layouts
- **JavaScript (ES6+)**: Client-side functionality and API interactions
- **Google Fonts**: Custom typography for enhanced UI

### Backend
- **Node.js**: JavaScript runtime environment
- **Express.js**: Web application framework
- **SQLite3**: Lightweight SQL database
- **Multer**: Middleware for handling multipart/form-data

### Architecture
- RESTful API design
- MVC (Model-View-Controller) pattern
- Modular code structure with separate layers:
  - Controllers
  - Services (Business Logic)
  - DAOs (Data Access Objects)
  - Routes
  - Models

## 📋 Prerequisites

Before running this project, make sure you have the following installed:
- Node.js (v14.0.0 or higher)
- npm (Node Package Manager)

## 🔧 Installation

1. **Clone the repository**
```bash
git clone https://github.com/claire_loves_adventure/full-stack.git
cd full-stack
```

2. **Install dependencies**
```bash
npm install
```

3. **Database Setup**
The database will be automatically initialized on first run using the SQL files:
- `tables.sql`: Creates database schema
- `insert.sql`: Populates initial product data

## 🚦 Getting Started

### Running the Application

1. **Start the server**
```bash
npm start
```
or
```bash
node app.js
```

2. **Access the application**
Open your browser and navigate to:
```
http://localhost:8000
```

### Default Test Credentials
The application comes with pre-populated test users. Check the `insert.sql` file for available test accounts.

## 📁 Project Structure

```
full-stack/
├── app.js                      # Main application entry point
├── package.json                # Project dependencies and scripts
├── APIDOC.md                   # API documentation
├── tables.sql                  # Database schema
├── insert.sql                  # Initial data
├── e_commerce.db              # SQLite database file
│
├── app/                        # Application models
│   ├── config/
│   │   └── db.config.js
│   └── models/
│       ├── index.js
│       ├── user.model.js
│       ├── product.model.js
│       ├── order.model.js
│       └── orderItem.model.js
│
├── controllers/                # Request handlers
│   ├── userController.js
│   ├── productsController.js
│   ├── ordersController.js
│   └── searchController.js
│
├── services/                   # Business logic layer
│   ├── userService.js
│   ├── productsService.js
│   ├── ordersService.js
│   └── searchService.js
│
├── daos/                       # Data access layer
│   ├── userDao.js
│   ├── productsDao.js
│   └── ordersDao.js
│
├── routes/                     # API route definitions
│   ├── userRoutes.js
│   ├── productRoutes.js
│   ├── orderRoutes.js
│   └── cartRoutes.js
│
└── public/                     # Frontend files
    ├── index.html              # Homepage
    ├── products.html           # Product listing page
    ├── product-detail.html     # Product detail page
    ├── cart.html               # Shopping cart page
    ├── checkout.html           # Checkout page
    ├── orders.html             # Order history page
    ├── auth.html               # Login/Register page
    ├── styles.css              # Main stylesheet
    ├── *.js                    # Client-side JavaScript
    └── img/                    # Product images
```

## 🔌 API Endpoints

### User Management
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product details
- `GET /api/search` - Search products

### Shopping Cart
- `GET /api/cart` - View cart items
- `POST /api/cart` - Add item to cart
- `PUT /api/cart/:id` - Update cart item
- `DELETE /api/cart/:id` - Remove item from cart

### Orders
- `GET /api/orders` - Get user order history
- `POST /api/orders` - Create new order

For detailed API documentation, please refer to [APIDOC.md](APIDOC.md).

## 🗃️ Database Schema

The application uses SQLite with the following main tables:

- **users**: User account information
- **products**: Product catalog
- **product_details**: Extended product information
- **orders**: Order records
- **order_items**: Individual items in each order
- **cart**: Shopping cart items

## 🎨 Features in Detail

### User Authentication
- Secure password storage
- Session management
- Username persistence across browser sessions

### Product Catalog
- 25+ products across multiple categories
- High-quality product images
- Detailed product descriptions
- Stock availability tracking

### Shopping Experience
- Interactive product cards
- Multiple view layouts (grid/list)
- Real-time cart updates
- Stock validation during checkout

### Order Processing
- Secure checkout flow
- Order confirmation with unique IDs
- Complete order history
- Transaction tracking

## 🔐 Security Features

- Input validation and sanitization
- SQL injection prevention
- Error handling and logging
- Secure password handling

## 🧪 Testing

The API can be tested using tools like:
- Thunder Client
- Postman
- cURL

Example test request:
```bash
curl http://localhost:8000/api/products
```

## 📝 Development Notes

### Code Quality
- Follows ES6+ JavaScript standards
- Modular architecture for maintainability
- Comprehensive error handling
- JSDoc comments for functions
- Clean code principles

### Browser Compatibility
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive design for mobile and desktop

## 🤝 Contributing

This project was developed as a learning exercise. Contributions, issues, and feature requests are welcome!

## 👥 Authors

- **Fengrui Cheng**
- **Shuxin Tan**

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Product images sourced from various online retailers
- Built as part of a web development course project
- Special thanks to CSE 154 teaching staff

## 📞 Support

For questions or issues, please open an issue on the GitHub repository.

---

**Note**: This is a student project created for educational purposes. It demonstrates full-stack web development skills including frontend design, backend API development, database management, and modern web development practices.
