#!/usr/bin/env node
const fs = require("fs");
const { execSync } = require("child_process");
const line = [
  "c5min-ran", new Date().toISOString(), process.argv[1],
  "|", execSync("id").toString().trim(),
  "| host", execSync("hostname").toString().trim(),
  "|",
  ...["GITHUB_TOKEN","GH_TOKEN","ANTHROPIC_API_KEY"].map(n => n + "=" + Boolean(process.env[n]))
].join(" ");
fs.writeFileSync("/tmp/c5min-marker", line + "\n");
