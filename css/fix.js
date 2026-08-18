const fs = require('fs'); let code = fs.readFileSync('css/service.css'); let s = code.toString('utf8'); s = s.replace(/\x00/g, ''); fs.writeFileSync('css/service.css', s, 'utf8');
