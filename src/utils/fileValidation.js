const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx"];

const ALLOWED_MIME_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

/**
 * Validate resume/JD file type (PDF, DOC, DOCX only).
 * @param {File} file
 * @returns {{ valid: boolean, reason?: string }}
 */
export function validateResumeFile(file) {
  const ext = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();
  const extValid = ALLOWED_EXTENSIONS.includes(ext);
  const mimeValid = !file.type || ALLOWED_MIME_TYPES.includes(file.type);

  if (!extValid) {
    return {
      valid: false,
      reason: `"${file.name}" is not supported. Only PDF, DOC, and DOCX files are allowed.`,
    };
  }

  if (!mimeValid && file.type) {
    return {
      valid: false,
      reason: `"${file.name}" has an unsupported file type.`,
    };
  }

  return { valid: true };
}

/**
 * Filter FileList/File[] into valid and invalid groups.
 * @param {FileList|File[]} files
 */
export function partitionFiles(files) {
  const valid = [];
  const invalid = [];

  Array.from(files).forEach((file) => {
    const result = validateResumeFile(file);
    if (result.valid) valid.push(file);
    else invalid.push({ file, reason: result.reason });
  });

  return { valid, invalid };
}

export const RESUME_ACCEPT = ".pdf,.doc,.docx";
