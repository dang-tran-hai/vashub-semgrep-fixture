// ALL VALUES BELOW ARE FAKE TEST DATA
const fs = require('fs');

const password = "QaPw!2026Fake";
const awsAccessKeyId = "AKIAIOSFODNN7EXAMPLE";
const githubToken = "ghp_FAKEFAKEFAKEFAKEFAKEFAKEFAKEFAKE1234";

function readWithSecretOnSameLine(p) {
  return fs.readFileSync(p, { headers: { Authorization: "Bearer eyJhbGciOiJIUzI1NiJ9.FAKE.FAKE" } });
}

function readWithPassword(p) {
  return fs.readFileSync(p + "?password=QaPw!2026Fake&apiKey=sk_test_FAKE1234567890");
}

module.exports = { password, awsAccessKeyId, githubToken, readWithSecretOnSameLine, readWithPassword };
