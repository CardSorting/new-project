const fs = require('fs');
const path = require('path');

// Read the image mapping
const imageMapping = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'public', 'instruments', 'image-mapping.json'), 'utf8'));

// Read the current constants file
const constantsPath = path.join(__dirname, '..', 'lib', 'constants.ts');
let constantsContent = fs.readFileSync(constantsPath, 'utf8');

// Update each instrument with its corresponding image URL
Object.entries(imageMapping).forEach(([instrumentName, imagePath]) => {
  // Create a regex pattern to match the instrument line
  const pattern = new RegExp(`(\\s*\\{\\s*name:\\s*'${instrumentName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}',\\s*emoji:\\s*'[^']*',\\s*category:\\s*'[^']*')(\\s*\\},?)`, 'g');
  
  // Replace with the updated line including imageUrl
  constantsContent = constantsContent.replace(pattern, `$1, imageUrl: '${imagePath}'$2`);
});

// Write the updated content back
fs.writeFileSync(constantsPath, constantsContent);

console.log('✅ Updated constants.ts with AI-generated instrument images!');
console.log(`📊 Updated ${Object.keys(imageMapping).length} instruments`);
