const fs = require('fs');

function twoOnOneLine(a, b) {
  return [fs.readFileSync(a), fs.readFileSync(b)];
}

function differentLines(a, b) {
  const x = fs.readFileSync(a);
  const y = fs.readFileSync(b);
  return [x, y];
}

function differentRulesSameLine(name, pattern) { return [require(name), new RegExp(pattern)]; }

module.exports = { twoOnOneLine, differentLines, differentRulesSameLine };
