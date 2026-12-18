import dotenv from 'dotenv';
import path from 'path';
// Select environment
const selectedEnv = (process.env.ENV || 'QA').toLowerCase();

// Load environment file from config/env folder
const envPath = path.resolve(
  process.cwd(),
  'config',
  'env',
  `.env.${selectedEnv}`
);
const result = dotenv.config({ path: envPath });
if (result.error) {
  throw new Error(
    `Unable to load environment file: ${envPath}`
  );
}
// Read environment variables
function readEnv(name: string, fallback?: string): string {
  const value = process.env[name] || fallback;
  if (!value) {
    throw new Error(`Missing environment variable: ${name}`);
  }
  return value;
}
// Export environment configuration
export const env = {
  environment: selectedEnv.toUpperCase(),

  baseUrl: readEnv('BASE_URL', 'https://automationexercise.com'),

  apiBaseUrl: readEnv('API_BASE_URL', 'https://automationexercise.com'),

  authBaseUrl: readEnv('AUTH_BASE_URL', 'https://dummyjson.com')
};
console.log('Running Environment:', env.environment);
console.log('Base URL:', env.baseUrl);
