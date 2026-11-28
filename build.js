// Bygger index.html ud fra template.html + core.js
const fs=require('fs');
fs.writeFileSync('index.html',fs.readFileSync('template.html','utf8').replace('/*CORE*/',fs.readFileSync('core.js','utf8')));
console.log('index.html bygget');
