const OpenAI = require('openai');
const config = require('../config');
const { AppError } = require('../utils/AppError');
const logger = require('../utils/logger');

const openai = new OpenAI({
  apiKey: config.env.openaiApiKey
});

const systemPrompt = `You are an expert resume analyzer and career consultant. Analyze the provided resume and return a structured JSON response with the following fields:
1. "extractedSkills": Array of technical skills, soft skills, tools, and technologies found in the resume
2. "suggestedJobRoles": Array of job titles that match the candidate's profile (be realistic and specific)
3. "resumeStrengths": Array of strengths in the resume (formatting, content, achievements, etc.)
4. "missingSkills": Array of important skills for modern tech jobs that are missing from the resume
5. "improvementSuggestions": Array of actionable suggestions to improve the resume

Return ONLY valid JSON, no additional text. Use this exact format:
{
  "extractedSkills": ["skill1", "skill2"],
  "suggestedJobRoles": ["role1", "role2"],
  "resumeStrengths": ["strength1", "strength2"],
  "missingSkills": ["skill1", "skill2"],
  "improvementSuggestions": ["suggestion1", "suggestion2"]
}`;

const analyzeResume = async (resumeText) => {
  if (!config.env.openaiApiKey || config.env.openaiApiKey === 'your-openai-api-key-here') {
    logger.warn('OpenAI API key not configured, using mock analysis');
    return getMockAnalysis();
  }

  try {
    const response = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: resumeText }
      ],
      temperature: 0.3,
      max_tokens: 2000
    });

    const content = response.choices[0]?.message?.content;
    if (!content) {
      throw new AppError('No response from AI model', 500);
    }

    const cleanedContent = content.replace(/```json|```/g, '').trim();
    const analysis = JSON.parse(cleanedContent);

    return {
      extractedSkills: analysis.extractedSkills || [],
      suggestedJobRoles: analysis.suggestedJobRoles || [],
      resumeStrengths: analysis.resumeStrengths || [],
      missingSkills: analysis.missingSkills || [],
      improvementSuggestions: analysis.improvementSuggestions || []
    };
  } catch (error) {
    logger.error(`AI Analysis error: ${error.message}`);
    
    if (error instanceof SyntaxError) {
      throw new AppError('Failed to parse AI response', 500);
    }
    
    if (error.status === 401) {
      throw new AppError('Invalid OpenAI API key', 500);
    }
    
    throw new AppError('Failed to analyze resume', 500);
  }
};

const getMockAnalysis = () => {
  return {
    extractedSkills: [
      'JavaScript', 'React', 'Node.js', 'MongoDB', 'Express.js',
      'Git', 'REST APIs', 'HTML/CSS', 'Problem Solving'
    ],
    suggestedJobRoles: [
      'Full Stack Developer', 'Frontend Engineer', 'Junior Web Developer',
      'JavaScript Developer', 'Software Engineer'
    ],
    resumeStrengths: [
      'Clear professional summary',
      'Relevant technical skills',
      'Good project descriptions',
      'Modern tech stack familiarity'
    ],
    missingSkills: [
      'TypeScript',
      'Cloud platforms (AWS/Azure/GCP)',
      'Docker/Kubernetes',
      'CI/CD pipelines',
      'Testing frameworks (Jest, Cypress)'
    ],
    improvementSuggestions: [
      'Add more quantifiable achievements with metrics',
      'Include TypeScript in your tech stack',
      'Add cloud platform experience',
      'Include testing experience',
      'Add open source contributions if any'
    ]
  };
};

module.exports = {
  analyzeResume
};
