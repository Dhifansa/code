const fs = require('fs');
const path = require('path');

const dirs = ['app/about', 'app/project', 'components', 'app'];

function processDir(dir) {
  if (!fs.existsSync(dir)) return;
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.tsx')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      const replacements = [
        { regex: /dark:bg-\[#121212\]\/80/g, replacement: 'dark:bg-zinc-950/80' },
        { regex: /dark:bg-\[#121212\]/g, replacement: 'dark:bg-zinc-950' },
        { regex: /dark:text-\[#f3f4f6\]/g, replacement: 'dark:text-zinc-100' },
        { regex: /dark:text-\[#e5e7eb\]/g, replacement: 'dark:text-zinc-200' },
        { regex: /dark:bg-\[#1e1e1e\]/g, replacement: 'dark:bg-zinc-900' },
        { regex: /dark:bg-\[#2a2a2a\]/g, replacement: 'dark:bg-zinc-800' },
        { regex: /dark:text-\[#4ade80\]/g, replacement: 'dark:text-emerald-400' },
        { regex: /dark:text-\[#9ca3af\]/g, replacement: 'dark:text-zinc-400' },
        { regex: /dark:text-\[#d1d5db\]/g, replacement: 'dark:text-zinc-300' },
        { regex: /dark:bg-\[#061410\]/g, replacement: 'dark:bg-emerald-950' },
        { regex: /dark:border-\[#2a826a\]/g, replacement: 'dark:border-emerald-600' },
      ];

      let originalContent = content;
      for (const { regex, replacement } of replacements) {
        content = content.replace(regex, replacement);
      }

      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content);
        console.log(`Fixed ${fullPath}`);
      }
    }
  }
}

dirs.forEach(processDir);
console.log('Done fixing colors!');
