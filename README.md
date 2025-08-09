# PPF (Professionnel Pour les Fluides) - E-commerce Website

A comprehensive e-commerce platform specialized in fluid equipment and plumbing supplies for the Tunisian market. This is a professional-grade website built for PPF, featuring a complete product catalog, secure authentication, shopping cart functionality, and modern responsive design.

## 🚀 Project Overview

PPF (Professionnel Pour les Fluides) is a specialized Tunisian e-commerce platform offering:

- **Comprehensive Product Catalog**: 1000+ products across multiple categories
- **Professional Grade Equipment**: PPR, PVC, PVC-C, UH-PVC, PEHD, Brass, Stainless Steel
- **Complete Solutions**: Pipes, fittings, valves, pumps, water treatment, and accessories
- **Expert Service**: Technical consultation and professional support

### 🛠 Technology Stack

**Backend:**
- Node.js with Express.js
- TypeScript for type safety
- Prisma ORM with SQLite database
- JWT authentication
- Express Rate Limiting & Security
- File upload support with Multer

**Frontend:**
- React 18 with TypeScript
- React Router for navigation
- Tailwind CSS for styling
- Context API for state management
- React Hot Toast for notifications
- Heroicons for icons

## 📦 Product Categories

Our comprehensive catalog includes:

### 🔧 **PPR (Polypropylene Random Copolymer)**
- Tubes PPR (PN10/PN16/PN20) - Diameters: 20-160mm
- Fittings: Elbows, Tees, Couplers, Unions
- Valves and ball valves
- Welding tools and accessories

### 🔧 **PVC (Polyvinyl Chloride)**
- Pressure tubes (PN10/PN16) - Diameters: 20-315mm
- Complete fitting range
- Valves and check valves
- Industrial grade options

### 🔧 **Brass & Stainless Steel**
- Compression and threaded fittings
- High-quality valves
- Sanitary connections (Tri-clamp)
- Grades 304L/316L stainless steel

### 🔧 **Pumps & Water Treatment**
- Surface and submersible pumps
- Pressure boosters
- Water filtration systems
- Anti-scale treatment

### 🔧 **Accessories & Tools**
- Installation tools
- Welding equipment
- Sealing materials
- Support and fixing systems

## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Git

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ppf-website
```

2. **Install Backend Dependencies**
```bash
cd backend
npm install
```

3. **Install Frontend Dependencies**
```bash
cd ../frontend
npm install
```

4. **Setup Database**
```bash
cd ../backend
npm run prisma:generate
npm run prisma:push
```

5. **Seed the Database**
```bash
npm run seed
```

### Running the Application

1. **Start the Backend Server**
```bash
cd backend
npm run dev
```
The backend will run on `http://localhost:5000`

2. **Start the Frontend Development Server**
```bash
cd frontend
npm start
```
The frontend will run on `http://localhost:3000`

### Default Admin Credentials

- **Email**: admin@ppf.tn
- **Password**: admin123

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `POST /api/auth/change-password` - Change password

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:slug` - Get category by slug
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Products (Coming Soon)
- `GET /api/products` - Get all products
- `GET /api/products/:slug` - Get product by slug
- `POST /api/products` - Create product (Admin)
- `PUT /api/products/:id` - Update product (Admin)
- `DELETE /api/products/:id` - Delete product (Admin)

## 🗂 Database Schema

Our comprehensive database includes:

- **Users**: Customer and admin management
- **Categories**: Hierarchical product organization
- **Products**: Complete product information with specifications
- **Shopping Cart**: Session-based cart management
- **Orders**: Complete order processing
- **Reviews**: Customer feedback system
- **Addresses**: Customer shipping information

## 🎨 Design Features

- **Modern UI/UX**: Clean, professional design with Tailwind CSS
- **Responsive Design**: Optimized for desktop, tablet, and mobile
- **Accessibility**: WCAG compliant with proper semantic HTML
- **Performance**: Optimized loading and smooth animations
- **SEO Ready**: Meta tags and structured data

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting
- Input validation
- CORS protection
- Helmet.js security headers
- SQL injection protection with Prisma

## 📱 Mobile Responsiveness

- Fully responsive design
- Mobile-first approach
- Touch-friendly interface
- Optimized for all screen sizes

## 🚀 Deployment

### Backend Deployment
```bash
cd backend
npm run build
npm start
```

### Frontend Deployment
```bash
cd frontend
npm run build
# Serve the build folder
```

### Environment Variables

**Backend (.env)**
```
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="7d"
PORT=5000
NODE_ENV="production"
FRONTEND_URL="https://your-domain.com"
```

**Frontend (.env)**
```
REACT_APP_API_URL="https://your-api-domain.com/api"
```

## 📈 Performance Optimization

- **Database**: Optimized queries with Prisma
- **Frontend**: Code splitting and lazy loading
- **Images**: Optimized and compressed
- **Caching**: Browser and server-side caching
- **Bundle Size**: Optimized with tree shaking

## 🔄 Planned Features

- [ ] Advanced product search and filtering
- [ ] Real-time inventory management
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] Multi-language support (Arabic/French)
- [ ] Advanced analytics dashboard
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Bulk order management
- [ ] Customer loyalty program

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For technical support or business inquiries:

- **Email**: contact@ppf.tn
- **Phone**: +216 70 123 456
- **Address**: Zone Industrielle Ariana, 2080 Ariana, Tunisia

## 📄 License

This project is proprietary software developed for PPF (Professionnel Pour les Fluides).

---

**PPF - Professionnel Pour les Fluides**
*Your trusted partner for all fluid equipment needs in Tunisia*