# 🎓 Samrat Classes - Educational Platform

<div align="center">

![Samrat Classes Logo](samratclasses/src/assets/logo2.png)

**Empowering Students for 23+ Years** | **A Modern Full-Stack Educational Platform**

[![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org/)
[![Laravel](https://img.shields.io/badge/Laravel-12.0-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com/)
[![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![PHP](https://img.shields.io/badge/PHP-8.2-777BB4?style=for-the-badge&logo=php&logoColor=white)](https://php.net/)

[![Live Demo](https://img.shields.io/badge/Live_Demo-https://samratclasses.com-00C851?style=for-the-badge&logo=globe&logoColor=white)](https://samratclasses.com)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

</div>

---

## 🌟 Overview

**Samrat Classes** is a comprehensive educational platform built with modern web technologies, serving students for over 23 years. This full-stack application combines a beautiful React frontend with a robust Laravel backend, providing an intuitive interface for students, parents, and administrators.

### 🎯 Key Highlights

- **📚 23+ Years of Educational Excellence** - Proven track record in academic success
- **🚀 Modern Tech Stack** - React 19, Laravel 12, Vite, Tailwind CSS
- **📱 Fully Responsive** - Optimized for all devices and screen sizes
- **🔐 Secure Admin Panel** - OTP-based authentication system
- **📊 Real-time Data** - Dynamic testimonials and posts management
- **🎨 Beautiful UI/UX** - Modern design with smooth animations

---

## 🏗️ Architecture

### Frontend (React + Vite)
```
samratclasses/
├── src/
│   ├── components/          # Reusable UI components
│   ├── pages/              # Main application pages
│   ├── assets/             # Images and static files
│   └── styles/             # CSS and styling
├── public/                 # Static assets
└── dist/                   # Production build
```

### Backend (Laravel API)
```
samratclassesbackend/
├── app/
│   ├── Http/Controllers/   # API controllers
│   ├── Models/            # Eloquent models
│   └── Mail/              # Email services
├── database/
│   ├── migrations/        # Database schema
│   └── seeders/           # Sample data
├── routes/
│   └── api.php            # API routes
└── storage/               # File uploads
```

---

## ✨ Features

### 🎓 Student & Parent Features
- **📖 Interactive Homepage** - Engaging hero section with call-to-action
- **⭐ Testimonials System** - Real-time testimonials with star ratings
- **📰 News & Posts** - Latest updates and educational content
- **📞 Contact Integration** - Direct phone and email contact
- **🗺️ Location Services** - Interactive Google Maps integration
- **📱 Mobile-First Design** - Optimized for all devices

### 🔐 Admin Features
- **🛡️ Secure Authentication** - OTP-based login system
- **📊 Dashboard** - Comprehensive admin panel
- **✏️ Content Management** - Create, edit, and delete posts
- **💬 Testimonials Management** - Moderate and manage testimonials
- **📁 File Upload** - Secure image and document uploads
- **📧 Email Notifications** - Automated OTP delivery

### 🎨 Technical Features
- **⚡ Fast Performance** - Vite build system for optimal loading
- **🔒 Security First** - Laravel Sanctum for API authentication
- **📱 PWA Ready** - Progressive Web App capabilities
- **🎯 SEO Optimized** - Meta tags and structured data
- **🌐 CORS Enabled** - Cross-origin resource sharing
- **📊 Error Handling** - Comprehensive error management

---

## 🚀 Tech Stack

### Frontend Technologies
- **React 19.1.0** - Latest React with concurrent features
- **Vite 7.0** - Lightning-fast build tool
- **React Router DOM 7.6.3** - Client-side routing
- **Axios 1.10.0** - HTTP client for API calls
- **Tailwind CSS 4.1** - Utility-first CSS framework
- **Bootstrap 5.3.7** - Additional UI components

### Backend Technologies
- **Laravel 12.0** - Modern PHP framework
- **PHP 8.2** - Latest PHP version
- **Laravel Sanctum 4.1** - API authentication
- **MySQL** - Database management
- **Laravel Mail** - Email services
- **File Storage** - Secure file handling

### Development Tools
- **ESLint** - Code linting and formatting
- **PostCSS** - CSS processing
- **Autoprefixer** - CSS vendor prefixes
- **Composer** - PHP dependency management
- **NPM** - Node package management

---

## 🛠️ Installation & Setup

### Prerequisites
- **Node.js** (v18 or higher)
- **PHP** (v8.2 or higher)
- **Composer** (Latest version)
- **MySQL** (v8.0 or higher)
- **Git** (Latest version)

### Frontend Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/samrat-classes-website.git
cd samrat-classes-website/samratclasses

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

### Backend Setup

```bash
# Navigate to backend directory
cd ../samratclassesbackend

# Install PHP dependencies
composer install

# Copy environment file
cp .env.example .env

# Generate application key
php artisan key:generate

# Configure database in .env file
# DB_CONNECTION=mysql
# DB_HOST=127.0.0.1
# DB_PORT=3306
# DB_DATABASE=samrat_classes
# DB_USERNAME=your_username
# DB_PASSWORD=your_password

# Run migrations
php artisan migrate

# Start Laravel server
php artisan serve
```

### Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
APP_NAME="Samrat Classes"
APP_ENV=production
APP_KEY=your_generated_key
APP_DEBUG=false
APP_URL=https://samratclasses.com

DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=samrat_classes
DB_USERNAME=your_username
DB_PASSWORD=your_password

MAIL_MAILER=smtp
MAIL_HOST=your_smtp_host
MAIL_PORT=587
MAIL_USERNAME=your_email
MAIL_PASSWORD=your_password
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=noreply@samratclasses.com
MAIL_FROM_NAME="Samrat Classes"
```

---

## 📱 API Endpoints

### Public Endpoints
```http
GET    /api/testimonials     # Get all testimonials
POST   /api/testimonials     # Create new testimonial
GET    /api/posts           # Get all posts
```

### Admin Endpoints (Protected)
```http
POST   /api/login           # Admin login
POST   /api/admin/verify-otp # Verify OTP
POST   /api/posts           # Create new post
PUT    /api/posts/{id}      # Update post
DELETE /api/posts/{id}      # Delete post
PUT    /api/testimonials/{id} # Update testimonial
DELETE /api/testimonials/{id} # Delete testimonial
POST   /api/upload          # Upload files
```

---

## 🎨 Design System

### Color Palette
- **Primary Red**: `#B91C1C` - Brand color for headers and CTAs
- **Gold Accent**: `#FFD700` - Contact information and highlights
- **Dark Background**: `#1a1a1a` - Footer and dark sections
- **Light Gray**: `#F3F4F6` - Card backgrounds and subtle elements

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Bold, 1.5em - 2.5em
- **Body Text**: Regular, 1em - 1.15em
- **Small Text**: 0.92em - 0.98em

### Components
- **Cards**: Rounded corners, subtle shadows
- **Buttons**: Gradient backgrounds, hover effects
- **Forms**: Clean inputs with validation
- **Navigation**: Fixed header with smooth scrolling

---

## 🔒 Security Features

- **🔐 OTP Authentication** - Two-factor authentication for admin access
- **🛡️ CSRF Protection** - Cross-site request forgery prevention
- **🔑 API Token Security** - Laravel Sanctum for secure API access
- **📁 File Upload Security** - Validated file types and sizes
- **🌐 CORS Configuration** - Controlled cross-origin access
- **🔒 Environment Variables** - Sensitive data protection

---

## 📊 Performance Optimizations

- **⚡ Vite Build System** - Lightning-fast development and builds
- **🖼️ Image Optimization** - Compressed and optimized assets
- **📦 Code Splitting** - Lazy loading for better performance
- **🗄️ Database Indexing** - Optimized database queries
- **💾 Caching** - Redis caching for improved response times
- **📱 Responsive Images** - Adaptive image loading

---

## 🧪 Testing

```bash
# Run frontend tests
cd samratclasses
npm run test

# Run backend tests
cd samratclassesbackend
php artisan test
```

---

## 🚀 Deployment

### Frontend Deployment
```bash
# Build for production
npm run build

# Deploy dist/ folder to your hosting service
# Recommended: Vercel, Netlify, or AWS S3
```

### Backend Deployment
```bash
# Set production environment
APP_ENV=production
APP_DEBUG=false

# Optimize for production
composer install --optimize-autoloader --no-dev
php artisan config:cache
php artisan route:cache
php artisan view:cache

# Deploy to your server
# Recommended: DigitalOcean, AWS EC2, or Laravel Forge
```

---

## 📈 Future Enhancements

- [ ] **📱 Mobile App** - React Native application
- [ ] **💬 Live Chat** - Real-time student support
- [ ] **📊 Analytics Dashboard** - Student performance tracking
- [ ] **🎥 Video Integration** - Online classes and tutorials
- [ ] **📚 Course Management** - Structured learning paths
- [ ] **💳 Payment Integration** - Online fee payment system
- [ ] **📧 Email Marketing** - Automated communication
- [ ] **🌍 Multi-language** - Internationalization support

---

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork** the repository
2. **Create** a feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

### Development Guidelines
- Follow PSR-12 coding standards for PHP
- Use ESLint configuration for JavaScript
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed

---

## 📞 Contact & Support

### Samrat Classes
- **🌐 Website**: [https://samratclasses.com](https://samratclasses.com)
- **📧 Email**: sushilsemlani@gmail.com
- **📱 Phone**: +91 9820098207 / +91 8369800781
- **📍 Address**: Vimal Apartments, SV Road, Goregaon West, Mumbai

### Technical Support
- **🐛 Bug Reports**: [GitHub Issues](https://github.com/yourusername/samrat-classes-website/issues)
- **💡 Feature Requests**: [GitHub Discussions](https://github.com/yourusername/samrat-classes-website/discussions)
- **📖 Documentation**: [Wiki](https://github.com/yourusername/samrat-classes-website/wiki)

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Laravel Community** - For the amazing PHP framework
- **React Team** - For the powerful frontend library
- **Tailwind CSS** - For the utility-first CSS framework
- **Vite Team** - For the lightning-fast build tool
- **All Contributors** - Who helped make this project better

---

<div align="center">

**Made with ❤️ by the Samrat Classes Team**

*Empowering students for 23+ years and counting...*

[![GitHub stars](https://img.shields.io/github/stars/yourusername/samrat-classes-website?style=social)](https://github.com/yourusername/samrat-classes-website)
[![GitHub forks](https://img.shields.io/github/forks/yourusername/samrat-classes-website?style=social)](https://github.com/yourusername/samrat-classes-website)
[![GitHub watchers](https://img.shields.io/github/watchers/yourusername/samrat-classes-website?style=social)](https://github.com/yourusername/samrat-classes-website)

</div>
