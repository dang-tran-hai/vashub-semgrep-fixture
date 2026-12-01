function build(prefix, body, suffix) {
  return new RegExp(
    prefix +
    body +
    suffix
  );
}

function dynamicRequire(moduleName) {
  return require(moduleName);
}

// BONUS: may or may not be in the ruleset
function bonusEval(code) {
  return eval(code);
}

function bonusExec(cmd) {
  const cp = require('child_process');
  return cp.exec('ls ' + cmd);
}

module.exports = { build, dynamicRequire, bonusEval, bonusExec };
