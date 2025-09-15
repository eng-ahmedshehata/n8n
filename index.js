#!/usr/bin/env node

// Simple startup script for n8n on Railway
console.log('Starting n8n on Railway...');

const { exec } = require('child_process');

// Set default environment variables if not set
process.env.N8N_HOST = process.env.N8N_HOST || '0.0.0.0';
process.env.N8N_PORT = process.env.PORT || process.env.N8N_PORT || '5678';
process.env.N8N_PROTOCOL = process.env.N8N_PROTOCOL || 'http';
process.env.WEBHOOK_URL = process.env.WEBHOOK_URL || `${process.env.N8N_PROTOCOL}://${process.env.RAILWAY_PUBLIC_DOMAIN || 'localhost:' + process.env.N8N_PORT}`;

console.log(`n8n will be available at: ${process.env.WEBHOOK_URL}`);
console.log(`Host: ${process.env.N8N_HOST}`);
console.log(`Port: ${process.env.N8N_PORT}`);

// Start n8n
const n8nProcess = exec('npx n8n start', { 
  stdio: 'inherit',
  env: process.env 
});

n8nProcess.stdout.on('data', (data) => {
  console.log(data);
});

n8nProcess.stderr.on('data', (data) => {
  console.error(data);
});

n8nProcess.on('close', (code) => {
  console.log(`n8n process exited with code ${code}`);
  process.exit(code);
});

// Handle process termination
process.on('SIGTERM', () => {
  console.log('Received SIGTERM, shutting down gracefully...');
  n8nProcess.kill('SIGTERM');
});

process.on('SIGINT', () => {
  console.log('Received SIGINT, shutting down gracefully...');
  n8nProcess.kill('SIGINT');
});