#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const PDFPasswordFree = require('./index');

const args = process.argv.slice(2);
const command = args[0];
const pdfFree = new PDFPasswordFree();

function showHelp() {
  console.log('\n--- PDF Password Free CLI ---\n');
  console.log('Usage:');
  console.log('  node cli.js batch [password]         - Batch process all PDFs');
  console.log('  node cli.js file <filename> [pwd]    - Process a single PDF');
  console.log('  node cli.js check <filename>         - Check if PDF is protected');
  console.log('  node cli.js help                     - Show this help message\n');
}

async function main() {
  switch (command) {
    case 'batch':
      await pdfFree.batchProcess(args[1] || '');
      break;

    case 'file':
      if (!args[1]) {
        console.error('Error: Please specify a filename');
        showHelp();
        process.exit(1);
      }
      const inputPath = path.join(pdfFree.inputDir, args[1]);
      const outputPath = path.join(pdfFree.outputDir, `unlocked_${args[1]}`);
      await pdfFree.removePdfPassword(inputPath, args[2] || '', outputPath);
      break;

    case 'check':
      if (!args[1]) {
        console.error('Error: Please specify a filename');
        showHelp();
        process.exit(1);
      }
      const filePath = path.join(pdfFree.inputDir, args[1]);
      const isProtected = await pdfFree.isPdfProtected(filePath);
      console.log(`File: ${args[1]} - Protected: ${isProtected ? 'Yes' : 'No'}`);
      break;

    case 'help':
    case '-h':
    case '--help':
      showHelp();
      break;

    default:
      if (command) {
        console.error(`Unknown command: ${command}`);
      }
      showHelp();
  }
}

main().catch(error => {
  console.error(`Fatal error: ${error.message}`);
  process.exit(1);
});
