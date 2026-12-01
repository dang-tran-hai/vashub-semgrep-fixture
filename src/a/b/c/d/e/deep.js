const fs = require('fs');

function deep(p) {
  return fs.existsSync(p);
}

module.exports = { deep };
