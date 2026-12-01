const fs = require('fs');

function readOrder(name) {
  return fs.readFileSync(name);
}

module.exports = { readOrder };
