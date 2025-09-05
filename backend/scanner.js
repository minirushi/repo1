const fs = require('fs');
const path = require('path');
const rules = require('./rules.json');

// Mock function to generate a fix suggestion.
// In a real app, this could be a call to an AI model.
function generateFix(issue) {
  return issue.suggestion;
}

/**
 * Scans a directory for issues based on the rules in rules.json.
 * @param {string} directory - The absolute path to the directory to scan.
 * @returns {Array} - An array of issue objects.
 */
function scanDirectory(directory) {
  const issues = [];
  const filesToScan = getAllFiles(directory);

  filesToScan.forEach(file => {
    // Avoid scanning node_modules or other dependencies
    if (file.includes('node_modules') || file.includes('.git')) {
      return;
    }

    const content = fs.readFileSync(file, 'utf-8');
    const lines = content.split('\n');

    lines.forEach((line, index) => {
      rules.forEach(rule => {
        const regex = new RegExp(rule.pattern, 'i'); // case-insensitive
        if (regex.test(line)) {
          issues.push({
            issue: rule.suggestion.split('.')[0], // A short title for the issue
            severity: rule.severity,
            file: path.relative(directory, file),
            line: index + 1,
            suggestion: generateFix(rule),
          });
        }
      });
    });
  });

  return issues;
}

/**
 * Recursively gets all files in a directory.
 * @param {string} dirPath - The path to the directory.
 * @param {Array} arrayOfFiles - An array to store file paths.
 * @returns {Array} - A flattened array of full file paths.
 */
function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach(file => {
    const fullPath = path.join(dirPath, file);
    try {
      if (fs.statSync(fullPath).isDirectory()) {
        arrayOfFiles = getAllFiles(fullPath, arrayOfFiles);
      } else {
        arrayOfFiles.push(fullPath);
      }
    } catch (error) {
      console.error(`Could not stat path: ${fullPath}. Skipping. Error: ${error.message}`);
    }
  });

  return arrayOfFiles;
}

module.exports = { scanDirectory };
