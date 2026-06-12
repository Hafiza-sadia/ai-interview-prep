const { PDFParse } = require("pdf-parse"); 
const generateInterviewReport = require("../service/ai.service"); 
const interviewReportModel = require("../models/interviewRep.model"); 

async function generateInterviewReportController(req, res) { 
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: "Validation Error: Please upload your resume PDF." });
    }

    let resumeContent = "";
    try {
        const pdfParser = new PDFParse({ data: req.file.buffer });
        const dataBuffer = await pdfParser.getText();
        await pdfParser.destroy();
        resumeContent = dataBuffer.text || ""; 
    } catch (pdfErr) {
        console.error("PDF Parsing Error:", pdfErr.message);
        // Fallback or rethrow
        throw new Error("Failed to parse PDF: " + pdfErr.message);
    }

    const { selfDescription, jobDescription } = req.body; 
    if (!jobDescription?.trim()) {
      return res.status(400).json({ success: false, message: "Validation Error: Job description is required." });
    }

    console.log("⏳ Triggering Gemini Core Model...");
    let parsedAiData = await generateInterviewReport({ 
      resume: resumeContent, 
      selfDescription, 
      jobDescription 
    }); 

    // Defensive mapping for array fields
    const technicalQuestions = Array.isArray(parsedAiData.technicalQuestions) 
      ? parsedAiData.technicalQuestions.map(q => 
          typeof q === 'string' ? { question: q, intention: "Technical exploration", answer: "Not provided" } : q
        )
      : [];

    const behavioralQuestions = Array.isArray(parsedAiData.behavioralQuestions)
      ? parsedAiData.behavioralQuestions.map(q => 
          typeof q === 'string' ? { question: q, intention: "Behavioral analysis", answer: "Not provided" } : q
        )
      : [];

    console.log("💾 Saving structured AI Report to MongoDB...");
    
    const interviewReport = await interviewReportModel.create({ 
      user: req.user.id,
      jobDescription,
      resume: resumeContent, 
      selfDescription, 
      matchScore: parsedAiData.matchScore || 0,
      technicalQuestions,
      behavioralQuestions,
      skillGap: parsedAiData.skillGap || {},
      preparationPlan: parsedAiData.preparationPlan || []
    }); 

    return res.status(201).json({ 
      message: "Interview report generated successfully.", 
      interviewReport 
    });

  } catch (error) {
    console.error("Controller Error:", error.message);
    return res.status(error.status || 500).json({ 
      success: false, 
      message: error.message || "Failed to generate interview report."
    });
  }
}

async function getUserReportsController(req, res) {
  try {
    const reports = await interviewReportModel.find({ user: req.user.id }).sort({ createdAt: -1 });
    return res.status(200).json({ success: true, reports });
  } catch (error) {
    console.error("❌ Controller Error (getUserReports):", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

async function getReportByIdController(req, res) {
  try {
    const report = await interviewReportModel.findOne({ _id: req.params.id, user: req.user.id });
    if (!report) {
      return res.status(404).json({ success: false, message: "Report not found." });
    }
    return res.status(200).json({ success: true, report });
  } catch (error) {
    console.error("❌ Controller Error (getReportById):", error.message);
    return res.status(500).json({ success: false, message: error.message });
  }
}

module.exports = { 
  generateInterviewReportController,
  getUserReportsController,
  getReportByIdController
};
