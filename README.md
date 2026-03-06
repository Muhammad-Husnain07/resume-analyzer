# AI Resume Analyzer Backend

A production-ready REST API for AI-powered resume analysis using Node.js, Express, MongoDB, and OpenAI GPT-4.

## Features

- **JWT Authentication** - Secure user registration and login
- **Resume Upload** - Support for PDF and DOCX files (max 10MB)
- **Text Extraction** - Automatic extraction of text from uploaded resumes
- **AI Analysis** - GPT-4 powered resume analysis with structured insights
- **Analysis History** - Search and paginate through previous analyses
- **Production Ready** - Rate limiting, validation, error handling, logging

## Tech Stack

- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **AI**: OpenAI GPT-4 API
- **Authentication**: JWT
- **Documentation**: Swagger UI

## Project Structure

```
src/
├── config/           # Configuration files
├── controllers/     # Request handlers
├── middleware/      # Express middleware
├── models/          # MongoDB models
├── routes/          # API routes
├── services/        # Business logic
├── utils/           # Utility functions
├── validators/      # Input validation
├── app.js           # Express app setup
└── server.js        # Entry point
```

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- OpenAI API key

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd resume-analyzer

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Configure .env file
# - MONGODB_URI: Your MongoDB connection string
# - OPENAI_API_KEY: Your OpenAI API key
# - JWT_SECRET: A secure random string

# Start the server
npm run dev
```

### API Endpoints

#### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

#### Resumes
- `POST /api/resumes/upload` - Upload a resume
- `GET /api/resumes` - List user resumes
- `GET /api/resumes/:id` - Get resume details
- `DELETE /api/resumes/:id` - Delete a resume

#### Analysis
- `POST /api/analyses/:resumeId` - Analyze a resume
- `GET /api/analyses` - List analyses
- `GET /api/analyses/:id` - Get analysis details

### Documentation

API documentation is available at `http://localhost:5000/api-docs`

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/resume-analyzer |
| JWT_SECRET | JWT secret key | (required) |
| JWT_EXPIRES_IN | Token expiration | 7d |
| OPENAI_API_KEY | OpenAI API key | (required) |
| MAX_FILE_SIZE | Max upload size | 10485760 (10MB) |

## Production Features

- Rate limiting (100 requests/15 min)
- Helmet security headers
- Input validation with Joi
- Centralized error handling
- Winston logging
- Environment-based configuration

## License

MIT
