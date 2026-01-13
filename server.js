const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const PDFPasswordFree = require('./index');

const app = express();
const pdfFree = new PDFPasswordFree();
const port = process.env.PORT || 3000;

// Create upload directory
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (path.extname(file.originalname).toLowerCase() === '.pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed'));
    }
  }
});

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'web.html'));
});

app.post('/api/process-pdf', upload.single('pdf'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const password = req.body.password || '';
    const outputPath = path.join('./output', `unlocked_${req.file.originalname}`);

    // Process the PDF
    const success = await pdfFree.removePdfPassword(
      req.file.path,
      password,
      outputPath
    );

    if (success) {
      // Read the output file
      const fileData = fs.readFileSync(outputPath);
      
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename=unlocked_${req.file.originalname}`);
      res.send(fileData);

      // Clean up uploaded file
      fs.unlinkSync(req.file.path);
    } else {
      res.status(500).json({ error: 'Failed to process PDF' });
    }
  } catch (error) {
    console.error('Error processing PDF:', error);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'PDF Password Free Server is running' });
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

// Start server
app.listen(port, () => {
  console.log(`\n\u2728 PDF Password Free Server`);
  console.log(`Server running on http://localhost:${port}`);
  console.log(`Open your browser to start processing PDFs!\n`);
});
