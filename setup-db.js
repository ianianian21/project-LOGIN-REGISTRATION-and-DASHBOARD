const fs = require('fs');
const { execSync } = require('child_process');

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('ERROR: DATABASE_URL not found in environment');
  process.exit(1);
}

console.log('DATABASE_URL found, creating .env file...');
fs.writeFileSync('.env', `DATABASE_URL=${DATABASE_URL}\n`);

console.log('Running drizzle-kit push...');
try {
  execSync('npx drizzle-kit push', { stdio: 'inherit' });
  console.log('Database schema pushed successfully!');
} catch (error) {
  console.error('Error pushing database schema:', error.message);
  process.exit(1);
} finally {
  if (fs.existsSync('.env')) {
    fs.unlinkSync('.env');
    console.log('Cleaned up .env file');
  }
}
