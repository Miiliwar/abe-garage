require("dotenv").config();
const bcrypt = require("bcryptjs");
const conn = require("./config/db.config");

(async () => {
  const rows = await conn.query(
    "SELECT employee_password_hashed FROM employee_pass WHERE employee_id = 1",
  );
  const dbHash = rows[0].employee_password_hashed;
  console.log("DB hash:     ", dbHash);
  console.log("Hash length: ", dbHash.length);
  const match = await bcrypt.compare("123456", dbHash);
  console.log("Match:       ", match);
})();
