const fs = require("fs");

class DataFileError extends Error {}

function load(filePath) {
  let raw;
  try {
    raw = fs.readFileSync(filePath, "utf8");
  } catch (err) {
    throw new DataFileError(`Sales data file not found or unreadable: ${filePath}`);
  }

  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new DataFileError(`Sales data file is not valid JSON: ${filePath}`);
  }
}

module.exports = { load, DataFileError };
