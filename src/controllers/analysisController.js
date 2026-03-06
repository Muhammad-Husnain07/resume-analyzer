const catchAsync = require('../utils/catchAsync');
const resumeService = require('../services/resumeService');

const analyzeResume = catchAsync(async (req, res) => {
  const analysis = await resumeService.analyzeResumeById(req.user._id, req.params.resumeId);

  res.status(200).json({
    success: true,
    message: 'Resume analyzed successfully',
    data: analysis
  });
});

const getAnalyses = catchAsync(async (req, res) => {
  const { page, limit, search } = req.query;
  
  const result = await resumeService.getAnalyses(req.user._id, page, limit, search);

  res.status(200).json({
    success: true,
    ...result
  });
});

const getAnalysis = catchAsync(async (req, res) => {
  const analysis = await resumeService.getAnalysisById(req.user._id, req.params.id);

  res.status(200).json({
    success: true,
    data: analysis
  });
});

module.exports = {
  analyzeResume,
  getAnalyses,
  getAnalysis
};
