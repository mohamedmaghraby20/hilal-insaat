// Build for the GitHub Pages preview at https://<user>.github.io/hilal-insaat/
import { execSync } from 'node:child_process';
const env = { ...process.env, BASE: process.env.BASE || '/hilal-insaat/' };
execSync('npx astro build', { stdio: 'inherit', env });
execSync('node scripts/prefix-base.mjs', { stdio: 'inherit', env });
