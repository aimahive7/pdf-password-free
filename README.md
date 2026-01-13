# PDF Password Free

A JavaScript-based application to remove password protection from PDF files. This tool provides both CLI and programmatic interfaces for easy PDF password removal.

## Features

- **Remove PDF Passwords**: Strip password protection from encrypted PDF files
- **Batch Processing**: Process multiple PDF files at once
- **Protection Detection**: Check if a PDF is password-protected
- **CLI Interface**: Command-line tool for easy usage
- **Programmatic API**: Use as a Node.js module in your projects
- **Cross-platform**: Works on Windows, Mac, and Linux

## Installation

```bash
npm install
```

## Dependencies

- `pdf-lib`: For PDF manipulation
- `pdfkit`: For PDF generation
- `qpdf`: For advanced PDF operations

## Usage

### Command Line Interface

#### Batch Process All PDFs

Place your PDF files in the `./input` directory, then run:

```bash
node cli.js batch
```

To process PDFs with a password:

```bash
node cli.js batch mypassword
```

#### Process a Single PDF

```bash
node cli.js file document.pdf
```

With password:

```bash
node cli.js file document.pdf mypassword
```

#### Check if PDF is Protected

```bash
node cli.js check document.pdf
```

#### View Help

```bash
node cli.js help
```

### Programmatic API

```javascript
const PDFPasswordFree = require('./index');

const pdfFree = new PDFPasswordFree();

// Remove password from a single file
await pdfFree.removePdfPassword('./input/document.pdf', 'password', './output/unlocked.pdf');

// Batch process
await pdfFree.batchProcess('password');

// Check if protected
const isProtected = await pdfFree.isPdfProtected('./input/document.pdf');
```

## File Structure

```
pdf-password-free/
├── index.js           # Main PDF processing logic
├── cli.js             # Command-line interface
├── package.json       # Project dependencies
├── package-lock.json  # Dependency lock file
├── input/             # Input directory for PDFs
├── output/            # Output directory for unlocked PDFs
└── README.md          # This file
```

## How It Works

1. **File Reading**: Reads the encrypted PDF file
2. **Loading**: Loads the PDF document using pdf-lib with `ignoreEncryption: true`
3. **Processing**: Extracts PDF content and metadata
4. **Saving**: Saves the PDF without password protection

## Examples

### Example 1: Batch Process Multiple PDFs

```bash
# Place PDF files in ./input directory
node cli.js batch
# Output files will be in ./output directory with "unlocked_" prefix
```

### Example 2: Process a Protected PDF

```bash
node cli.js file secret.pdf mypassword123
# Result: ./output/unlocked_secret.pdf
```

### Example 3: Use as a Module

```javascript
const PDFPasswordFree = require('./index');
const pdfFree = new PDFPasswordFree();

(async () => {
  const success = await pdfFree.removePdfPassword(
    './input/myfile.pdf',
    'password123',
    './output/myfile_unlocked.pdf'
  );
  
  if (success) {
    console.log('PDF unlocked successfully!');
  }
})();
```

## Limitations

- Works best with user-password protected PDFs
- Some PDFs with strong encryption may require the actual password
- Maintains original PDF quality and formatting

## Error Handling

The tool includes comprehensive error handling for:

- Missing input files
- Invalid PDF formats
- Permission errors
- Invalid passwords

## License

MIT License

## Support

For issues or feature requests, please create an issue in the repository.

