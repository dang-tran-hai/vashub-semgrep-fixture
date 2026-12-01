const fs = require('fs');

function load(p) {
  return fs.readFileSync(p);
}

module.exports = { load };
