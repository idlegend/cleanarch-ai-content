const fs = require("fs");
const path = require("path");

function printDir(dir, level = 0) {
  const files = fs.readdirSync(dir);
  files.forEach(file => {
    const fullPath = path.join(dir, file);
    console.log(" ".repeat(level * 2) + file);
    if (fs.statSync(fullPath).isDirectory()) {
      printDir(fullPath, level + 1);
    }
  });
}

printDir("./src");