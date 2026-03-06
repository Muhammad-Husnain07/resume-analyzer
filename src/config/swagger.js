const swaggerJsdoc = require('swagger-jsdoc');
const config = require('./index');

const swaggerOptions = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'AI Resume Analyzer API',
      version: '1.0.0',
      description: 'Production-ready REST API for AI-powered resume analysis using OpenAI GPT-4',
      contact: {
        name: 'Muhammad Husnain',
        email: 'muhammad.husnain.dev@gmail.com'
      },
      license: {
        name: 'MIT',
        url: 'https://opensource.org/licenses/MIT'
      }
    },
    servers: [
      {
        url: `http://localhost:${config.env.port}`,
        description: 'Development server'
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
          description: 'JWT token obtained from /api/auth/login'
        }
      },
      schemas: {
        User: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            name: { type: 'string' },
            email: { type: 'string', format: 'email' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        Resume: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            user: { type: 'string' },
            originalName: { type: 'string' },
            filename: { type: 'string' },
            path: { type: 'string' },
            mimetype: { type: 'string' },
            size: { type: 'integer' },
            extractedText: { type: 'string' },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        Analysis: {
          type: 'object',
          properties: {
            _id: { type: 'string' },
            user: { type: 'string' },
            resume: { type: 'string' },
            extractedSkills: {
              type: 'array',
              items: { type: 'string' }
            },
            suggestedJobRoles: {
              type: 'array',
              items: { type: 'string' }
            },
            resumeStrengths: {
              type: 'array',
              items: { type: 'string' }
            },
            missingSkills: {
              type: 'array',
              items: { type: 'string' }
            },
            improvementSuggestions: {
              type: 'array',
              items: { type: 'string' }
            },
            createdAt: { type: 'string', format: 'date-time' }
          }
        },
        AuthResponse: {
          type: 'object',
          properties: {
            success: { type: 'boolean' },
            token: { type: 'string' },
            user: { type: 'object' }
          }
        },
        Error: {
          type: 'object',
          properties: {
            success: { type: 'boolean', example: false },
            message: { type: 'string' }
          }
        }
      }
    },
    security: [{
      bearerAuth: []
    }]
  },
  apis: ['./src/routes/*.js']
};

const swaggerSpec = swaggerJsdoc(swaggerOptions);

module.exports = swaggerSpec;
