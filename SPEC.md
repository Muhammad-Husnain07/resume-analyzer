# AI Resume Analyzer - Backend Specification

## Project Overview
- **Project Name**: AI Resume Analyzer
- **Type**: Production-ready REST API Backend
- **Core Functionality**: AI-powered resume analysis that extracts text from uploaded resumes (PDF/DOCX), analyzes them using OpenAI API, and provides structured insights including skills, job roles, strengths, and improvement suggestions.
- **Target Users**: Job seekers, recruiters, career counselors

## Technology Stack
- **Runtime**: Node.js (v18+)
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT (JSON Web Tokens)
- **File Processing**: pdf-parse, mammoth (for DOCX)
- **AI Integration**: OpenAI API (GPT-4)
- **API Documentation**: Swagger UI (openapi-jsdoc)
- **Validation**: Joi
- **Security**: helmet, express-rate-limit, cors
- **Logging**: morgan + winston

## Project Structure (Clean Architecture)
```
src/
├── config/           # Configuration files
│   ├── database.js
│   ├── swagger.js
│   └── index.js
├── controllers/      # Request handlers
│   ├── authController.js
│   ├── resumeController.js
│   └── analysisController.js
├── middleware/       # Express middleware
│   ├── auth.js
│   ├── errorHandler.js
│   ├── upload.js
│   └── validation.js
├── models/           # MongoDB models
│   ├── User.js
│   ├── Resume.js
│   └── Analysis.js
├── routes/           # API routes
│   ├── authRoutes.js
│   ├── resumeRoutes.js
│   └── analysisRoutes.js
├── services/         # Business logic
│   ├── authService.js
│   ├── fileService.js
│   ├── aiService.js
│   └── resumeService.js
├── utils/            # Utility functions
│   ├── AppError.js
│   ├── catchAsync.js
│   └── helpers.js
├── validators/       # Input validation schemas
│   ├── authValidator.js
│   └── resumeValidator.js
├── app.js            # Express app setup
└── server.js         # Entry point
```

## Functionality Specification

### 1. Authentication System
- **Register**: Email, password, name
- **Login**: Email + password → JWT token
- **Protected Routes**: All resume/analysis endpoints require valid JWT
- **Password**: Hashed with bcrypt (12 rounds)

### 2. Resume Management
- **Upload**: PDF or DOCX files (max 10MB)
- **Storage**: Files stored locally in /uploads directory
- **Metadata**: Original filename, mimetype, size, upload date
- **Multiple Resumes**: Users can upload and manage multiple resumes

### 3. Text Extraction
- **PDF**: Using pdf-parse library
- **DOCX**: Using mammoth library
- **Error Handling**: Graceful handling of corrupted/unsupported files

### 4. AI Analysis
- **Model**: OpenAI GPT-4 API
- **Input**: Extracted resume text
- **Output Structure**:
  ```json
  {
    "extractedSkills": ["JavaScript", "React", "Node.js", ...],
    "suggestedJobRoles": ["Full Stack Developer", "Frontend Engineer", ...],
    "resumeStrengths": ["Strong technical skills", "Clear formatting", ...],
    "missingSkills": ["AWS", "Docker", "Kubernetes", ...],
    "improvementSuggestions": ["Add more quantifiable achievements", ...]
  }
  ```

### 5. Analysis History
- **Storage**: MongoDB with user association
- **Search**: By job role, skills, or date
- **Pagination**: 10 items per page, page number parameter

### 6. API Endpoints

#### Auth Routes
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user profile

#### Resume Routes
- `POST /api/resumes/upload` - Upload a resume (multipart/form-data)
- `GET /api/resumes` - List user's resumes (with pagination)
- `GET /api/resumes/:id` - Get specific resume details
- `DELETE /api/resumes/:id` - Delete a resume

#### Analysis Routes
- `POST /api/analyses/:resumeId` - Analyze a resume
- `GET /api/analyses` - List user's analyses (with pagination & search)
- `GET /api/analyses/:id` - Get specific analysis details

## Production Features

### Security
- Rate limiting: 100 requests per 15 minutes per IP
- Helmet.js for security headers
- CORS configuration
- Input validation with Joi
- JWT token expiration: 7 days

### Configuration
- Environment-based (.env file)
- Required variables:
  - PORT
  - MONGODB_URI
  - JWT_SECRET
  - OPENAI_API_KEY
  - NODE_ENV

### Error Handling
- Centralized error handler middleware
- Custom error class (AppError)
- Async error wrapper (catchAsync)
- Meaningful HTTP status codes and error messages

### Logging
- Morgan for HTTP request logging
- Winston for application logging
- Console + file transport for logs

### API Documentation
- Swagger UI available at /api-docs
- OpenAPI 3.0 specification
- All endpoints documented with examples

## Acceptance Criteria

1. ✅ Users can register and login with JWT authentication
2. ✅ Users can upload PDF/DOCX resumes (max 10MB)
3. ✅ System extracts text from uploaded files
4. ✅ AI analyzes resume and returns structured insights
5. ✅ All results stored in MongoDB
6. ✅ Users can search and paginate through analysis history
7. ✅ Rate limiting protects API from abuse
8. ✅ Input validation on all endpoints
9. ✅ Centralized error handling with proper HTTP codes
10. ✅ Environment-based configuration
11. ✅ Swagger documentation available
12. ✅ Clean architecture with separation of concerns
13. ✅ Professional project structure suitable for GitHub portfolio
