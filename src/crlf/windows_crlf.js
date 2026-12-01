const fs = require('fs');

function crlf(p) {
  return fs.readFileSync(p);
}

module.exports = { crlf };
