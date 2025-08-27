// Example source file for testing

function processData(input) {
  console.log('Processing input:', input);
  return input.toUpperCase();
}

// Utility functions
function validateInput(data) {
  if (!data) throw new Error('Invalid input');
  return true;
}

// Helper section
function formatOutput(result) {
  return `Result: ${result}`;
}

// End of utilities
const exports = { processData, validateInput, formatOutput };