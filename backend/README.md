# Art Gallery Backend

Production-grade backend API for the Online Art Gallery application.

## Project Structure

```
src/
├── config/              # Configuration files (database, etc.)
├── controllers/         # Business logic and request handlers
├── middleware/          # Custom middleware functions
├── models/              # MongoDB schemas and models
├── routes/              # API route definitions
├── utils/               # Helper functions and utilities
├── app.js               # Express application setup
├── constant.js          # Application-wide constants
└── server.js            # Server entry point
```

## Features

- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT Authentication** - Secure authentication
- **File Upload** - Multer for image uploads
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Morgan** - HTTP request logging
- **Environment Variables** - Dotenv configuration

## Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment Variables**
   ```bash
   cp .env.example .env
   ```
   Update `.env` with your configuration

3. **Start Development Server**
   ```bash
   npm run dev
   ```

4. **Start Production Server**
   ```bash
   npm start
   ```

## Available Scripts

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm test` - Run tests with coverage
- `npm run test:watch` - Run tests in watch mode

## API Endpoints

All API endpoints are prefixed with `/api/v1`

### Health Check
- `GET /health` - Server health check

### Artworks (To be implemented)
- `GET /artworks` - Get all artworks
- `GET /artworks/:id` - Get single artwork
- `POST /artworks` - Create artwork (Admin only)
- `PUT /artworks/:id` - Update artwork (Admin only)
- `DELETE /artworks/:id` - Delete artwork (Admin only)

### Admin (To be implemented)
- `POST /admin/login` - Admin login
- `POST /admin/register` - Admin registration
- `GET /admin/dashboard` - Admin dashboard

## Environment Variables

See `.env.example` for all available configuration options.

## Next Steps

1. Create Models (Artwork, Admin, User)
2. Implement Controllers (Artwork, Admin, Auth)
3. Setup Routes (Artwork, Admin, Auth)
4. Create Middleware (Authentication, Validation)
5. Setup Utilities (Validators, Response Formatter, Error Handler)

## Development Guidelines

- Follow RESTful API conventions
- Use consistent naming conventions
- Add JSDoc comments for all functions
- Handle errors gracefully
- Validate all inputs
- Use environment variables for configuration
- Keep database queries optimized

## License

ISC
