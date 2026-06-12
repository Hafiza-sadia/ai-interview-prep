const express = require("express");
const interviewRouter = express.Router();
const authMiddleware = require("../middlewares/auth.middleware");
const upload = require("../middlewares/file.middleware"); // Multi-part memory buffer
const { 
    generateInterviewReportController,
    getUserReportsController,
    getReportByIdController
} = require("../controllers/interview.controller"); //

// 🔐 Post route mapping for generating the AI feedback report
interviewRouter.post(
    "/generate-report",
    authMiddleware.authUser, // Standard user verification hook
    upload.single("resume"), // Intercepts 'resume' key file upload from form-data
    generateInterviewReportController // Fires matching instructor schema logic
);

// 📜 Get all reports for the logged-in user
interviewRouter.get(
    "/history",
    authMiddleware.authUser,
    getUserReportsController
);

// 🔍 Get a specific report by ID
interviewRouter.get(
    "/report/:id",
    authMiddleware.authUser,
    getReportByIdController
);

module.exports = interviewRouter;