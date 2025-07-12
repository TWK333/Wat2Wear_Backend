# Wat2Wear Backend API

<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" />
</p>

<p align="center">
  <strong>Wat2Wear</strong> - A smart wardrobe organizer mobile application that helps users to manage and schedule their clothing items and outfit based on weather conditions and personal style preferences.
</p>

## 🚀 Features

- **User Authentication & Authorization** - JWT-based authentication with Google/Facebook OAuth
- **Weather Integration** - Real-time weather data integration for outfit recommendations
- **Image Processing** - Background removal and image analysis using Google Vision API
- **Push Notifications** - OneSignal integration for outfit reminders
- **File Upload** - Cloudinary integration for image storage
- **Email Notifications** - Password reset and account notifications
- **Database Management** - PostgreSQL with TypeORM and migrations
- **API Documentation** - Swagger/OpenAPI documentation

## 🛠️ Tech Stack

- **Framework**: NestJS (Node.js)
- **Database**: PostgreSQL with TypeORM
- **Authentication**: JWT, Passport.js, OAuth (Google/Facebook)
- **File Storage**: Cloudinary
- **Image Processing**: Google Vision API, Background Removal Service
- **Notifications**: OneSignal
- **Email**: Nodemailer
- **Weather API**: Open-Meteo
- **Documentation**: Swagger/OpenAPI

## 📋 Prerequisites

- Node.js (v18 or higher)
- PostgreSQL (v15 or higher)
- Python 3.8+ (for background removal service)
- npm or yarn

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <repository-url>
cd wat2-wear_backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

Copy the environment example file and configure your variables:

```bash
cp env.example .env
```

Update the `.env` file with your configuration:

```env
# Application Configuration
NODE_ENV=development
PORT=3000
APP_URL=http://localhost:3000
ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001

# Database Configuration
DB_TYPE=postgres
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASS=your-password
DB_NAME=wat2wear_db
DB_URL=postgresql://postgres:your-password@localhost:5432/wat2wear_db

# Authentication
JWT_SECRET=your-jwt-secret-key
JWT_EXPIRES_IN=1d
JWT_REFRESH_SECRET=your-jwt-refresh-secret-key
JWT_REFRESH_EXPIRES_IN=30d
JWT_RESET_SECRET=your-jwt-reset-secret-key
JWT_RESET_EXPIRES_IN=15m

# Email Configuration
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=your-email@gmail.com
MAIL_PASS=your-app-password
MAIL_FROM=your-email@gmail.com

# Cloudinary Configuration
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

# Google OAuth
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/v1/auth/google/callback

# Facebook OAuth
FACEBOOK_APP_ID=your-facebook-app-id
FACEBOOK_APP_SECRET=your-facebook-app-secret
FACEBOOK_CALLBACK_URL=http://localhost:3000/api/v1/auth/facebook/callback

# OneSignal Configuration
ONESIGNAL_APP_ID=your-onesignal-app-id
ONESIGNAL_API_KEY=your-onesignal-api-key

# External Services
PYTHON_MICRO_SERVICE_URL=http://localhost:5000
APP_DEEP_LINK=wat2wear://
```

### 4. Database Setup

Create the database and run migrations:

```bash
# Create database (if not exists)
createdb wat2wear_db

# Run migrations
npm run migration:run

# Seed the database (optional)
npm run seed:run
```

### 5. Start the Application

```bash
# Development mode
npm run start:dev

# Production mode
npm run start:prod
```

The API will be available at `http://localhost:3000`

## 📚 API Documentation

Once the application is running, you can access the Swagger documentation at:

```
http://localhost:3000/api/docs
```

## 🗄️ Database Schema

The application includes the following main entities:

- **Users** - User accounts and profiles
- **User Settings** - User preferences and notification settings
- **Clothing Items** - Individual clothing pieces
- **Outfits** - Complete outfit combinations
- **Outfit Schedules** - Scheduled outfit recommendations
- **Notifications** - Push notification records

## 🔧 Available Scripts

```bash
# Development
npm run start:dev          # Start in development mode
npm run start:debug        # Start in debug mode

# Production
npm run start:prod         # Start in production mode
npm run build              # Build the application

# Database
npm run migration:run      # Run database migrations
npm run migration:revert   # Revert last migration
npm run migration:generate # Generate new migration
npm run seed:run           # Run database seeders

# Testing
npm run test               # Run unit tests
npm run test:e2e           # Run end-to-end tests
npm run test:cov           # Run tests with coverage

# Code Quality
npm run lint               # Run ESLint
npm run format             # Format code with Prettier
```

## 🏗️ Project Structure

```
src/
├── auth/                 # Authentication & authorization
├── users/                # User management
├── outfits/              # Outfit management
├── clothing-items/       # Clothing item management
├── outfit-schedules/     # Outfit scheduling
├── notifications/        # Push notifications
├── weather-forecasts/    # Weather integration
├── vision/               # Image analysis
├── background_removal/   # Background removal service
├── upload/               # File upload handling
├── mail/                 # Email services
├── user-settings/        # User preferences
├── enums/                # Application enums
├── config/               # Configuration files
├── database/             # Database setup & migrations
├── helper/               # Utility functions
├── interceptors/         # Request/response interceptors
└── pipes/                # Validation pipes
```

## 🔐 Authentication

The API supports multiple authentication methods:

- **Local Authentication** - Email/password login
- **Google OAuth** - Google account integration
- **Facebook OAuth** - Facebook account integration
- **JWT Tokens** - Access and refresh tokens
- **Password Reset** - Email-based password recovery

## 📱 API Endpoints

### Authentication

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/google` - Google OAuth login
- `POST /auth/facebook` - Facebook OAuth login
- `POST /auth/refresh` - Refresh access token
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password

### Users

- `GET /users` - Get all users
- `GET /users/:id` - Get user by ID
- `PATCH /users/:id` - Update user profile
- `DELETE /users/delete-account` - Delete user account

### Outfits

- `GET /outfits` - Get user outfits
- `POST /outfits` - Create new outfit
- `PATCH /outfits/:id` - Update outfit
- `DELETE /outfits/:id` - Delete outfit

### Clothing Items

- `GET /clothing-items` - Get clothing items
- `POST /clothing-items` - Add clothing item
- `PATCH /clothing-items/:id` - Update clothing item
- `DELETE /clothing-items/:id` - Delete clothing item

### Weather & Recommendations

- `GET /weather-forecasts` - Get weather data
- `POST /vision/detect` - Analyze clothing images
- `POST /background-removal` - Remove image backgrounds

## 🚀 Deployment

### Environment Variables

Make sure to set all required environment variables in your production environment:

- Database credentials
- JWT secrets
- OAuth credentials
- API keys for external services
- Email configuration
- Cloudinary credentials

### Docker Deployment

```bash
# Build the Docker image
docker build -t wat2wear-backend .

# Run the container
docker run -p 3000:3000 wat2wear-backend
```

### Production Considerations

1. **Security**: Use strong JWT secrets and enable HTTPS
2. **Database**: Use a managed PostgreSQL service
3. **File Storage**: Configure Cloudinary for production
4. **Monitoring**: Set up logging and monitoring
5. **CORS**: Configure allowed origins for production domains

## 🧪 Testing

```bash
# Run unit tests
npm run test

# Run e2e tests
npm run test:e2e

# Run tests with coverage
npm run test:cov
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:

- Create an issue in the repository
- Contact the development team
- Check the API documentation at `/api/docs`

## 🔗 Related Projects

- **Frontend**: [Wat2Wear Frontend](link-to-frontend)
- **Mobile App**: [Wat2Wear Mobile](link-to-mobile)
- **Background Removal Service**: Python microservice for image processing

---

<p align="center">
  Built with ❤️ using <a href="https://nestjs.com">NestJS</a>
</p>
