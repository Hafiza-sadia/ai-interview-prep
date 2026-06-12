const mongoose = require("mongoose");

// 1️⃣ Technical Question Sub-Schema
const technicalQuestionSchema = new mongoose.Schema(
  {
    question: { type: String, required: [true, "Technical question is required"] },
    intention: { type: String, required: [true, "Intention is required"] },
    answer: { type: String, required: [true, "Answer is required"] },
  },
  { _id: false }
);

// 2️⃣ Behavioral Question Sub-Schema
const behavioralQuestionSchema = new mongoose.Schema(
  {
    question: { type: String, required: [true, "Behavioral question is required"] },
    intention: { type: String, required: [true, "Intention is required"] },
    answer: { type: String, required: [true, "Answer is required"] },
  },
  { _id: false }
);

// 3️⃣ Skill Gap Sub-Schema
const skillGapSchema = new mongoose.Schema(
  {
    matchedSkills: [{ type: String }],
    missingSkills: [{ type: String }],
    readinessScore: { type: Number, min: 0, max: 100 }
  },
  { _id: false }
);

// 4️⃣ Day-by-Day Preparation Plan Sub-Schema
const preparationPlanSchema = new mongoose.Schema(
  {
    day: { type: Number, required: [true, "Day is required"] },
    focus: { type: String, required: [true, "Focus is required"] },
    tasks: [{ type: String, required: [true, "Task is required"] }]
  },
  { _id: false }
);

// 5️⃣ Main Master Schema
const interviewReportSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    jobDescription: { type: String, required: [true, "Job description is required"] },
    resume: { type: String },
    selfDescription: { type: String },
    matchScore: { type: Number, min: 0, max: 100 },
    technicalQuestions: [technicalQuestionSchema],
    behavioralQuestions: [behavioralQuestionSchema],
    skillGap: skillGapSchema,
    preparationPlan: [preparationPlanSchema]
  },
  { timestamps: true }
);

const InterviewReport = mongoose.model("InterviewReport", interviewReportSchema);
module.exports = InterviewReport;