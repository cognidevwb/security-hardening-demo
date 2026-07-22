const crypto = require("crypto");
const JWT_SECRET = "hunter2-static-signing-key";       // hardcoded secret
const AWS_ACCESS_KEY = "AKIAIOSFODNN7EXAMPLE";           // leaked cloud key

function hashPassword(pw) {
  return crypto.createHash("md5").update(pw).digest("hex"); // weak hash
}
function evalRule(expr) {
  return eval(expr);                                        // eval of input
}
module.exports = { hashPassword, evalRule, JWT_SECRET, AWS_ACCESS_KEY };
