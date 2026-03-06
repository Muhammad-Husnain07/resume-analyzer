const Resume = require('../models/Resume');
const Analysis = require('../models/Analysis');
const { extractText, deleteFile } = require('./fileService');
const { analyzeResume } = require('./aiService');
const { NotFoundError } = require('../utils/AppError');
const { formatPagination, createPaginationMeta, sanitizeSearchQuery } = require('../utils/helpers');

const uploadResume = async (userId, file) => {
  const extractedText = await extractText(file);

  const resume = await Resume.create({
    user: userId,
    originalName: file.originalname,
    filename: file.filename,
    path: file.path,
    mimetype: file.mimetype,
    size: file.size,
    extractedText
  });

  return resume;
};

const getResumes = async (userId, page = 1, limit = 10) => {
  const { skip, limit: lim } = formatPagination(page, limit);

  const [resumes, total] = await Promise.all([
    Resume.find({ user: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(lim)
      .select('-extractedText'),
    Resume.countDocuments({ user: userId })
  ]);

  return {
    resumes,
    pagination: createPaginationMeta(total, parseInt(page), lim)
  };
};

const getResumeById = async (userId, resumeId) => {
  const resume = await Resume.findOne({ _id: resumeId, user: userId });
  
  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  return resume;
};

const deleteResume = async (userId, resumeId) => {
  const resume = await Resume.findOne({ _id: resumeId, user: userId });
  
  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  await Promise.all([
    deleteFile(resume.path),
    Analysis.deleteMany({ resume: resumeId })
  ]);

  await Resume.findByIdAndDelete(resumeId);

  return true;
};

const analyzeResumeById = async (userId, resumeId) => {
  const resume = await Resume.findOne({ _id: resumeId, user: userId });
  
  if (!resume) {
    throw new NotFoundError('Resume not found');
  }

  const existingAnalysis = await Analysis.findOne({ resume: resumeId });
  if (existingAnalysis) {
    return existingAnalysis;
  }

  const analysisResult = await analyzeResume(resume.extractedText);

  const analysis = await Analysis.create({
    user: userId,
    resume: resumeId,
    ...analysisResult
  });

  return analysis;
};

const getAnalyses = async (userId, page = 1, limit = 10, search = '') => {
  const { skip, limit: lim } = formatPagination(page, limit);
  const searchQuery = sanitizeSearchQuery(search);

  let query = { user: userId };
  
  if (searchQuery) {
    query.$or = [
      { suggestedJobRoles: { $regex: searchQuery, $options: 'i' } },
      { extractedSkills: { $regex: searchQuery, $options: 'i' } }
    ];
  }

  const [analyses, total] = await Promise.all([
    Analysis.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(lim)
      .populate({
        path: 'resume',
        select: 'originalName filename'
      }),
    Analysis.countDocuments(query)
  ]);

  return {
    analyses,
    pagination: createPaginationMeta(total, parseInt(page), lim)
  };
};

const getAnalysisById = async (userId, analysisId) => {
  const analysis = await Analysis.findOne({ _id: analysisId, user: userId })
    .populate({
      path: 'resume',
      select: 'originalName filename path mimetype size extractedText'
    });

  if (!analysis) {
    throw new NotFoundError('Analysis not found');
  }

  return analysis;
};

module.exports = {
  uploadResume,
  getResumes,
  getResumeById,
  deleteResume,
  analyzeResumeById,
  getAnalyses,
  getAnalysisById
};
