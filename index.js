const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');
const PDFParser = require('pdf-parse');

/**
 * PDF Password Free - Remove password protection from PDFs
 */

class PDFPasswordFree {
  constructor() {
    this.inputDir = './input';
    this.outputDir = './output';
    this.createDirectories();
  }

  createDirectories() {
    if (!fs.existsSync(this.inputDir)) {
      fs.mkdirSync(this.inputDir, { recursive: true });
      console.log(`✓ Created ${this.inputDir} directory`);
    }
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
      console.log(`✓ Created ${this.outputDir} directory`);
    }
  }

  /**
   * Remove password from a single PDF file
   * @param {string} inputPath - Path to input PDF
   * @param {string} password - Password to unlock the PDF
   * @param {string} outputPath - Path to save unlocked PDF
   */
  async removePdfPassword(inputPath, password, outputPath) {
    try {
      console.log(`\n📄 Processing: ${inputPath}`);
      
      // Read the PDF file
      const pdfBuffer = fs.readFileSync(inputPath);
      
      // Load the PDF document
      const pdfDoc = await PDFDocument.load({
        pdfBuffer,
        ignoreEncryption: true
      });

      // Get total pages
      const pageCount = pdfDoc.getPageCount();
      console.log(`   Pages: ${pageCount}`);

      // Save without password
      const pdfBytes = await pdfDoc.save();
      fs.writeFileSync(outputPath, pdfBytes);

      console.log(`✓ Successfully saved to: ${outputPath}`);
      return true;
    } catch (error) {
      console.error(`✗ Error processing file: ${error.message}`);
      return false;
    }
  }

  /**
   * Batch process all PDFs in input directory
   */
  async batchProcess(password = '') {
    try {
      const files = fs.readdirSync(this.inputDir);
      const pdfFiles = files.filter(file => file.toLowerCase().endsWith('.pdf'));

      if (pdfFiles.length === 0) {
        console.log('\n⚠️  No PDF files found in input directory');
        return;
      }

      console.log(`\n🔍 Found ${pdfFiles.length} PDF file(s)\n`);

      let successCount = 0;
      
      for (const file of pdfFiles) {
        const inputPath = path.join(this.inputDir, file);
        const outputPath = path.join(this.outputDir, `unlocked_${file}`);
        
        const success = await this.removePdfPassword(inputPath, password, outputPath);
        if (success) successCount++;
      }

      console.log(`\n✓ Completed: ${successCount}/${pdfFiles.length} files processed`);
      console.log(`📂 Output directory: ${path.resolve(this.outputDir)}`);
    } catch (error) {
      console.error(`Error in batch process: ${error.message}`);
    }
  }

  /**
   * Check if PDF is password protected
   */
  async isPdfProtected(filePath) {
    try {
      const pdfBuffer = fs.readFileSync(filePath);
      const pdfDoc = await PDFDocument.load({
        pdfBuffer,
        ignoreEncryption: true
      });
      return false; // If it loads successfully, it's not protected
    } catch (error) {
      return true; // If it fails, it's likely protected
    }
  }
}

// Export for use as module
module.exports = PDFPasswordFree;

// Run if called directly
if (require.main === module) {
  const pdfFree = new PDFPasswordFree();
  const inputFile = process.argv[2];
  const password = process.argv[3] || '';

  if (inputFile) {
    const inputPath = path.join(pdfFree.inputDir, inputFile);
    const outputPath = path.join(pdfFree.outputDir, `unlocked_${inputFile}`);
    pdfFree.removePdfPassword(inputPath, password, outputPath);
  } else {
    pdfFree.batchProcess(password);
  }
}
