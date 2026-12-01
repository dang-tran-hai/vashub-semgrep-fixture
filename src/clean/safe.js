const fs = require('fs');

function readConfig() {
  return fs.readFileSync('config.json');
}

const re = new RegExp('^[a-z]+$');

module.exports = { readConfig, re };
