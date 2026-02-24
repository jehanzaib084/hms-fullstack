#!/usr/bin/env node
try {
  const path = require('path');
  const scriptDir = path.dirname(process.argv[1]);
  process.chdir(path.join(scriptDir, '..'));
  const dotenv = require('dotenv');
  dotenv.config();
  const jwt = require('jsonwebtoken');
  const email = process.env.ADMIN_EMAIL;
  const pass = process.env.ADMIN_PASSWORD;
  const secret = process.env.JWT_SECRET;
  if (!email || !pass || !secret) {
    console.error('Missing ADMIN_EMAIL, ADMIN_PASSWORD, or JWT_SECRET in .env');
    process.exit(1);
  }
  const token = jwt.sign(email + pass, secret);
  console.log(token);
} catch (e) {
  console.error(e.message || e);
  process.exit(1);
}
