const fs = require('fs');
const path = require('path');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const { AppError } = require('../utils/AppError');
const logger = require('../utils/logger');

const extractTextFromPDF = async (filePath) => {
  try {
    const dataBuffer = fs.readFileSync(filePath);
    const data = await pdf(dataBuffer);
    return data.text;
  } catch (error) {
    logger.error(`PDF extraction error: ${error.message}`);
    throw new AppError('Failed to extract text from PDF', 400);
  }
};

const extractTextFromDOCX = async (filePath) => {
  try {
    const result = await mammoth.extractRawText({ path: filePath });
    return result.value;
  } catch (error) {
    logger.error(`DOCX extraction error: ${error.message}`);
    throw new AppError('Failed to extract text from DOCX', 400);
  }
};

const extractText = async (file) => {
  const ext = path.extname(file.originalname).toLowerCase();
  
  let extractedText;
  
  if (ext === '.pdf') {
    extractedText = await extractTextFromPDF(file.path);
  } else if (ext === '.docx') {
    extractedText = await extractTextFromDOCX(file.path);
  } else {
    throw new AppError('Unsupported file format', 400);
  }

  if (!extractedText || extractedText.trim().length < 50) {
    throw new AppError('Could not extract sufficient text from the file', 400);
  }

  return extractedText;
};

const deleteFile = async (filePath) => {
  try {
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  } catch (error) {
    logger.error(`File deletion error: ${error.message}`);
  }
};

module.exports = {
  extractText,
  deleteFile
};
