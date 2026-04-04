const fs = require('fs');
global.window = {};
eval(fs.readFileSync('js/hieroEngine.js', 'utf8'));

const engineAr = new HieroglyphEngine({ inputLanguage: 'ar', behaviorMode: 'normalize' });
console.log("AR:", engineAr.translate('أدهم').finalString);

const engineEn = new HieroglyphEngine({ inputLanguage: 'en', behaviorMode: 'normalize' });
console.log("EN:", engineEn.translate('adham').finalString);
