const express = require('express');
const multer = require('multer');
const cors = require('cors');
const simpleGit = require('simple-git');
const AdmZip = require('adm-zip');
const path = require('path');
const fs = require('fs');
const rimraf = require('rimraf');
const { scanDirectory } = require('./scanner');

const app = express();
const port = 3001;

// Setup temporary storage for uploads and clones
const UPLOAD_DIR = path.join(__dirname, 'tmp/uploads');
const CLONE_DIR = path.join(__dirname, 'tmp/clones');
fs.mkdirSync(UPLOAD_DIR, { recursive: true });
fs.mkdirSync(CLONE_DIR, { recursive: true });

const upload = multer({ dest: UPLOAD_DIR });

// Enable CORS for the Next.js frontend
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());

app.post('/scan', upload.single('file'), async (req, res) => {
  const repoUrl = req.body.repoUrl;
  let scanPath = '';
  let cleanupPath = '';

  try {
    if (req.file) {
      // Handle ZIP file upload
      const zipFilePath = req.file.path;
      cleanupPath = path.join(UPLOAD_DIR, `${req.file.filename}-unzipped`);
      scanPath = cleanupPath;
      fs.mkdirSync(scanPath, { recursive: true });

      const zip = new AdmZip(zipFilePath);
      zip.extractAllTo(scanPath, /*overwrite*/ true);

      // Clean up the original zip file
      fs.unlinkSync(zipFilePath);

    } else if (repoUrl) {
      // Handle GitHub repository URL
      const repoName = repoUrl.split('/').pop().replace('.git', '');
      cleanupPath = path.join(CLONE_DIR, repoName + Date.now());
      scanPath = cleanupPath;

      await simpleGit().clone(repoUrl, scanPath);
    } else {
      return res.status(400).json({ error: 'No file or repository URL provided.' });
    }

    const issues = scanDirectory(scanPath);
    res.json(issues);

  } catch (error) {
    console.error('An error occurred during the scan:', error);
    res.status(500).json({ error: 'Failed to scan the provided source.' });
  } finally {
    // Cleanup the extracted/cloned files
    if (cleanupPath) {
      rimraf(cleanupPath, (err) => {
        if (err) {
          console.error(`Error cleaning up directory ${cleanupPath}:`, err);
        }
      });
    }
  }
});

app.listen(port, () => {
  console.log(`Backend server listening at http://localhost:${port}`);
});
