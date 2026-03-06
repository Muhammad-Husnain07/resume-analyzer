const catchAsync = require('../utils/catchAsync');
const resumeService = require('../services/resumeService');
const { AppError } = require('../utils/AppError');

const uploadResume = catchAsync(async (req, res) => {
  if (!req.file) {
    throw new AppError('Please upload a file', 400);
  }

  const resume = await resumeService.uploadResume(req.user._id, req.file);

  res.status(201).json({
    success: true,
    message: 'Resume uploaded successfully',
    data: resume
  });
});

const getResumes = catchAsync(async (req, res) => {
  const { page, limit } = req.query;
  
  const result = await resumeService.getResumes(req.user._id, page, limit);

  res.status(200).json({
    success: true,
    ...result
  });
});

const getResume = catchAsync(async (req, res) => {
  const resume = await resumeService.getResumeById(req.user._id, req.params.id);

  res.status(200).json({
    success: true,
    data: resume
  });
});

const deleteResume = catchAsync(async (req, res) => {
  await resumeService.deleteResume(req.user._id, req.params.id);

  res.status(200).json({
    success: true,
    message: 'Resume deleted successfully'
  });
});

module.exports = {
  uploadResume,
  getResumes,
  getResume,
  deleteResume
};
