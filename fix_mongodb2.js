const fs = require('fs');

let content = fs.readFileSync('aspir.js', 'utf8');

// Remove remaining MongoDB patterns
content = content.replace(/const \{ MongoClient \} = require\("mongodb"\);?\s*/g, '');
content = content.replace(/const dbName = ['"]myDatabase['"];?\s*/g, '');
content = content.replace(/const collectionName = ['"]userCodes['"];?\s*/g, '');
content = content.replace(/const db = client\.db\(dbName\);?\s*/g, '');
content = content.replace(/const collection = db\.collection\(collectionName\);?\s*/g, '');
content = content.replace(/const collection = db\.collection\(['"][\w]+['"]\);?\s*/g, '');

// Remove any remaining client references
content = content.replace(/await collection\./g, '// await collection.');
content = content.replace(/const \w+ = await collection\./g, '// const data = await collection.');

fs.writeFileSync('aspir.js', content);
console.log('More MongoDB references cleaned');
