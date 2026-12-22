import app from './app.js';
import { env } from './config/env.js';



const server = app.listen(env.port, () => {
  console.log(`[ACE API] listening on http://localhost:${env.port} (${env.nodeEnv})`);
});
const shutdown = (signal) => {
  console.log(`\n${signal} received — shutting down gracefully...`);
  server.close(() => {
    console.log('Server closed.');
    process.exit(0);
  });
  // Force exit after 5s if connections don't drain
  setTimeout(() => process.exit(1), 5000).unref();
};

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('unhandledRejection', (reason) => {
  console.error('✖ Unhandled rejection:', reason);
});
process.on('uncaughtException', (error) => {
  console.error('✖ Uncaught exception:', error);
  process.exit(1);
});

