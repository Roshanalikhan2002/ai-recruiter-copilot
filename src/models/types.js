/**
 * @typedef {Object} UploadedFile
 * @property {string} id
 * @property {string} name
 * @property {number} size
 * @property {string} type
 */

/**
 * @typedef {Object} Candidate
 * @property {string} id
 * @property {string} name
 * @property {number} matchScore
 * @property {number} skillMatch
 * @property {string[]} missingSkills
 * @property {number} experienceYears
 * @property {string} summary
 * @property {'Strong Fit'|'Good Fit'|'Needs Review'} recommendation
 * @property {string[]} matchedSkills
 * @property {string[]} strengths
 * @property {string[]} concerns
 * @property {string[]} interviewQuestions
 * @property {string} suggestedNextStep
 * @property {string} resumeSummary
 * @property {string} [sourceFileName]
 */

/**
 * @typedef {Object} ScreeningSession
 * @property {string} id
 * @property {string} jobTitle
 * @property {number} resumeCount
 * @property {Candidate[]} candidates
 * @property {string} analyzedAt
 * @property {number} avgMatchScore
 * @property {number} strongFits
 */

/**
 * @typedef {Object} AppSettings
 * @property {'local'|'huggingface'|'openai'} modelProvider
 * @property {string} modelName
 * @property {boolean} biasSafe
 * @property {{ skills: number, experience: number, education: number, keywords: number }} weights
 */

/**
 * @typedef {Object} ScreeningState
 * @property {string} jobDescription
 * @property {UploadedFile[]} resumeFiles
 * @property {UploadedFile|null} jdFile
 * @property {Candidate[]} candidates
 * @property {ScreeningSession[]} screeningHistory
 * @property {string|null} lastAnalyzedAt
 * @property {boolean} [isDemoMode]
 */

export {};
