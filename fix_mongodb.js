const fs = require('fs');

let content = fs.readFileSync('aspir.js', 'utf8');

// Remove MongoDB imports
content = content.replace(/const \{ MongoClient \} = require\('mongodb'\);?\s*/g, '');
content = content.replace(/const mongoUri = global\.mongoUri;?\s*/g, '');
content = content.replace(/const uri = global\.mongoUri;?\s*/g, '');

// Remove MongoDB client declarations and connections
content = content.replace(/const client = new MongoClient\(uri\);?\s*/g, '');
content = content.replace(/const client = new MongoClient\(mongoUri\);?\s*/g, '');
content = content.replace(/let client;?\s*/g, '');
content = content.replace(/client = new MongoClient\(mongoUri\);?\s*/g, '');
content = content.replace(/client = new MongoClient\(uri\);?\s*/g, '');
content = content.replace(/await client\.connect\(\);?\s*/g, '');
content = content.replace(/const db = client\.db\(['"]\w+['"]\);?\s*/g, '');
content = content.replace(/const collection = db\.collection\(['"]\w+['"]\);?\s*/g, '');

// Remove client.close() in finally blocks
content = content.replace(/if \(client\) await client\.close\(\);?\s*/g, '');
content = content.replace(/\/\/ await client\.close\(\);?\s*/g, '');
content = content.replace(/await client\.close\(\);?\s*/g, '');

// Fix empty try-finally blocks
content = content.replace(/\} finally \{\s*\}/g, '}');

fs.writeFileSync('aspir.js', content);
console.log('MongoDB references cleaned');
