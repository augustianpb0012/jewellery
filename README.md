# LUXE - Fashion & Jewelry E-commerce Website

A modern, responsive e-commerce website for luxury fashion and jewelry, inspired by high-end fashion retailers like Zara.

## 🌟 Features

### Homepage
- **Hero Section**: Eye-catching banner with call-to-action
- **Category Cards**: Women's Fashion, Men's Fashion, and Fine Jewelry
- **Featured Products**: Curated selection of premium items
- **Newsletter Signup**: Email subscription for exclusive offers
- **Responsive Design**: Optimized for all device sizes

### Product Catalogs
- **Women's Collection**: Dresses, tops, pants, outerwear
- **Jewelry Collection**: Necklaces, earrings, rings, bracelets
- **Advanced Filtering**: By category, size, price range, and material
- **Product Sorting**: Featured, price (low/high), newest, most popular
- **Load More**: Pagination with progressive loading

### Shopping Experience
- **Shopping Cart**: Sidebar cart with add/remove functionality
- **Product Quick View**: Modal for detailed product information
- **Color Selection**: Interactive color options for products
- **Product Search**: Modal search with suggestions
- **Price Display**: Clear pricing with sale indicators

### Interactive Features
- **Smooth Animations**: Fade-in effects and hover transitions
- **Mobile Menu**: Hamburger menu for mobile devices
- **Header Effects**: Auto-hide/show on scroll with blur effect
- **Visual Feedback**: Button states and loading indicators
- **AI Chatbot**: Intelligent customer service assistant for inquiries

## 🚀 Technologies Used

- **HTML5**: Semantic markup structure
- **CSS3**: Modern styling with Flexbox and Grid
- **JavaScript (ES6+)**: Interactive functionality and DOM manipulation
- **Font Awesome**: Icons for UI elements
- **Google Fonts**: Inter font family for typography
- **Unsplash**: High-quality product images

## 📱 Responsive Design

The website is fully responsive and optimized for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🎨 Design Features

### Color Palette
- Primary: Black (#000)
- Secondary: White (#fff)
- Accent: Various product-specific colors
- Gray scale for text hierarchy

### Typography
- Font Family: Inter (Google Fonts)
- Weight variations: 300, 400, 500, 600, 700
- Responsive font sizes

### Layout
- Container max-width: 1200px
- Grid-based product layouts
- Flexible navigation system

## 📁 File Structure

```
/
├── index.html          # Homepage
├── women.html          # Women's fashion catalog
├── jewelry.html        # Jewelry catalog
├── styles.css          # Main stylesheet
├── script.js           # Main JavaScript functionality
├── catalog.js          # Catalog-specific features
├── chatbot.css         # Chatbot styling
├── chatbot.js          # AI chatbot functionality
├── README.md           # Project documentation
└── LICENSE             # MIT License
```

## 🛠️ Getting Started

1. **Clone or Download** the repository
2. **Open** `index.html` in your web browser
3. **Navigate** through different sections using the navigation menu
4. **Test** features like adding items to cart, filtering products, and searching

### Local Development

For local development with live reload, you can use any static file server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npx http-server

# Using PHP
php -S localhost:8000
```

Then visit `http://localhost:8000` in your browser.

## 🛍️ How to Use

### Navigation
- Use the main navigation to browse categories
- Click the LUXE logo to return to homepage
- Use the hamburger menu on mobile devices

### Shopping
1. Browse products on category pages
2. Use filters to narrow down selections
3. Click "Add to Cart" to add items
4. View cart by clicking the shopping bag icon
5. Manage cart items in the sidebar

### Product Interaction
- Hover over products to see overlay actions
- Click "Quick View" for detailed product info
- Select different color options where available
- Use the search icon to find specific products

### Customer Support
- Click the floating chat button (bottom-right) to open the chatbot
- Ask questions about products, shipping, returns, or sizing
- Use quick reply buttons for common inquiries
- Get instant responses to customer service questions

## 🎯 Key JavaScript Features

### Shopping Cart (`script.js`)
- Add/remove items
- Quantity management
- Total calculation
- Persistent cart state

### Product Catalog (`catalog.js`)
- Dynamic filtering
- Sorting algorithms
- Pagination with "Load More"
- Search functionality

### AI Chatbot (`chatbot.js`)
- Natural language processing
- FAQ and customer service responses
- Product recommendations
- Multi-topic conversation handling
- Typing indicators and smooth animations

### UI Interactions
- Smooth scrolling
- Animation triggers
- Modal management
- Mobile menu handling

## 🔧 Customization

### Adding New Products
1. Follow the existing HTML structure in catalog pages
2. Add `data-category` and `data-price` attributes
3. Include product images from Unsplash or your own
4. Update the product information in the cards

### Styling Changes
- Modify CSS custom properties for theme colors
- Adjust spacing using the existing utility classes
- Change fonts by updating the Google Fonts import

### Functionality Extensions
- Add user authentication
- Implement backend integration
- Add payment processing
- Include product reviews

## 📋 Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test across different devices
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🎉 Credits

- **Images**: Unsplash photographers
- **Icons**: Font Awesome
- **Fonts**: Google Fonts (Inter)
- **Inspiration**: Modern e-commerce design patterns

## 🚀 Future Enhancements

- [ ] Backend integration (Node.js/PHP)
- [ ] User authentication system
- [ ] Payment gateway integration
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Admin panel for product management
- [ ] Email notifications
- [ ] Advanced analytics
- [ ] SEO optimization
- [ ] Performance optimizations

---

**LUXE** - Where luxury meets modern e-commerce design.
