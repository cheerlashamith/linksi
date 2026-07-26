const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
  fs.readdirSync(dir).forEach(f => {
    let dirPath = path.join(dir, f);
    let isDirectory = fs.statSync(dirPath).isDirectory();
    if (isDirectory) {
      walkDir(dirPath, callback);
    } else {
      callback(path.join(dir, f));
    }
  });
}

const srcDir = path.join(__dirname, 'src');

walkDir(srcDir, (filePath) => {
  if (filePath.endsWith('.ts') || filePath.endsWith('.tsx')) {
    let content = fs.readFileSync(filePath, 'utf8');
    // Regex to match imports with versions like "lucide-react@0.487.0" -> "lucide-react"
    // Handles double and single quotes
    const regex = /(from\s+['"])([^'"]+)@[\d\.]+([\w\-\.]*)(['"])/g;
    
    // Some are like "@radix-ui/react-tooltip@1.1.8"
    // We want to remove the "@1.1.8" at the end.
    
    let changed = false;
    const newContent = content.replace(/(from\s+['"])([^'"]+?)(@\d+\.\d+\.\d+[\w\-\.]*)(['"])/g, (match, p1, p2, p3, p4) => {
      changed = true;
      return p1 + p2 + p4;
    });

    if (changed) {
      console.log(`Fixing ${filePath}`);
      fs.writeFileSync(filePath, newContent, 'utf8');
    }
  }
});
