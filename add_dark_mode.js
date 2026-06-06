const fs = require('fs');
const path = require('path');

const dirs = ['app/about', 'app/project'];

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('page.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');

      const replacements = [
        { regex: /bg-\[#fafcf9\](?! dark:bg-)/g, replacement: 'bg-[#fafcf9] dark:bg-[#121212]' },
        { regex: /text-\[#1a1a1a\](?! dark:text-)/g, replacement: 'text-[#1a1a1a] dark:text-[#f3f4f6]' },
        { regex: /text-\[#2c2c2c\](?! dark:text-)/g, replacement: 'text-[#2c2c2c] dark:text-[#e5e7eb]' },
        { regex: /text-black(?! dark:text-)/g, replacement: 'text-black dark:text-white' },
        { regex: /bg-white(?!\/90)(?! dark:bg-)/g, replacement: 'bg-white dark:bg-[#1e1e1e]' },
        { regex: /bg-\[#f5f5f7\](?! dark:bg-)/g, replacement: 'bg-[#f5f5f7] dark:bg-[#2a2a2a]' },
        { regex: /text-\[#0b4b33\](?! dark:text-)/g, replacement: 'text-[#0b4b33] dark:text-[#4ade80]' },
        { regex: /text-\[#3b4752\](?! dark:text-)/g, replacement: 'text-[#3b4752] dark:text-[#9ca3af]' },
        { regex: /text-\[#6b7280\](?! dark:text-)/g, replacement: 'text-[#6b7280] dark:text-[#d1d5db]' },
        { regex: /bg-\[#0e271f\](?! dark:bg-)/g, replacement: 'bg-[#0e271f] dark:bg-[#061410]' },
      ];

      let originalContent = content;
      for (const { regex, replacement } of replacements) {
        content = content.replace(regex, replacement);
      }

      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content);
        console.log(`Updated ${fullPath}`);
      }
    }
  }
}

dirs.forEach(processDir);
console.log('Done!');
