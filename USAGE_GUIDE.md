# PDF Password Free - Complete Usage Guide

## Quick Start

### Option 1: Command Line Interface (CLI)

```bash
# View all available commands
node cli.js help

# Batch process all PDFs in ./input directory
node cli.js batch

# Process with a password
node cli.js batch mypassword123

# Process a single file
node cli.js file document.pdf
node cli.js file document.pdf password123
```

### Option 2: Web Server

```bash
# Start the server
node server.js

# Open http://localhost:3000 in your browser
# Upload PDF files through the web interface
```

### Option 3: Use as a Module

```javascript
const PDFPasswordFree = require('./index');
const pdfFree = new PDFPasswordFree();

// Remove password from a single PDF
await pdfFree.removePdfPassword(
  './input/secure.pdf',
  'mypassword',
  './output/unlocked.pdf'
);

// Batch process all PDFs
await pdfFree.batchProcess('mypassword');

// Check if PDF is protected
const isProtected = await pdfFree.isPdfProtected('./input/secure.pdf');
console.log(isProtected ? 'PDF is protected' : 'PDF is not protected');
```

## Project Files

### Core Files
- **index.js**: Main PDF processing logic
- **cli.js**: Command-line interface
- **server.js**: Express.js web server
- **web.html**: Web interface for processing PDFs

### Configuration
- **package.json**: Project dependencies and scripts
- **.gitignore**: Git ignore rules

### Documentation
- **README.md**: Project overview
- **USAGE_GUIDE.md**: This file

## Available Commands

### NPM Scripts

```bash
# Run batch processing
npm start

# Start web server
npm run server

# Run tests
npm test
```

### CLI Commands

#### Help
```bash
node cli.js help
```

#### Batch Processing
```bash
node cli.js batch [password]
```

#### Single File Processing
```bash
node cli.js file <filename> [password]
```

#### Check Protection Status
```bash
node cli.js check <filename>
```

## Directory Structure

```
pdf-password-free/
├── .gitignore              # Git ignore file
├── cli.js                  # CLI interface
├── index.js                # Main module
├── server.js               # Express server
├── web.html                # Web interface
├── package.json            # Dependencies
├── package-lock.json       # Lock file
├── README.md               # Project README
├── USAGE_GUIDE.md          # This guide
├── node_modules/           # Dependencies (auto-created)
├── input/                  # Input PDFs directory (auto-created)
├── output/                 # Output PDFs directory (auto-created)
└── uploads/                # Uploaded files (auto-created)
```

## Features

✓ Remove password protection from PDFs
✓ Batch process multiple PDFs
✓ Check if PDF is protected
✓ CLI and programmatic interfaces
✓ Web-based interface
✓ Express.js server support
✓ Error handling and logging
✓ Cross-platform compatibility

## Examples

### Example 1: Batch Process PDFs

1. Place PDF files in `./input` directory
2. Run: `node cli.js batch`
3. Unlocked files appear in `./output` directory

### Example 2: Process Single Protected PDF

```bash
node cli.js file myfile.pdf password123
# Output: ./output/unlocked_myfile.pdf
```

### Example 3: Use in Node.js Project

```javascript
const PDFPasswordFree = require('./index');

const pdfFree = new PDFPasswordFree();

(async () => {
  try {
    const result = await pdfFree.removePdfPassword(
      './input/secret.pdf',
      'secretpassword',
      './output/secret_unlocked.pdf'
    );
    
    if (result) {
      console.log('Successfully removed PDF password!');
    }
  } catch (error) {
    console.error('Error:', error.message);
  }
})();
```

## Troubleshooting

### Issue: Module not found
**Solution**: Run `npm install` to install dependencies

### Issue: Input directory not found
**Solution**: The directory is created automatically on first run

### Issue: Permission denied
**Solution**: Check file permissions and ensure write access to output directory

## Security Notes

- Passwords are not stored or transmitted
- All processing happens locally
- Output files are in the ./output directory
- Clean up uploaded files after processing

## Support

For issues or questions, check the README.md or create an issue in the repository.

