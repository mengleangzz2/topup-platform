// ecosystem.config.js
// PM2 Production Process Manager Config
// Run: pm2 start ecosystem.config.js --env production

module.exports = {
  apps: [
    {
      name: 'topup-backend',
      script: './backend/src/server.js',
      cwd: __dirname,
      instances: 'max',       // Use all CPU cores
      exec_mode: 'cluster',
      watch: false,
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'development',
        PORT: 5000,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 5000,
      },
      error_file: './logs/backend-error.log',
      out_file: './logs/backend-out.log',
      log_file: './logs/backend-combined.log',
      time: true,
      // Graceful shutdown
      kill_timeout: 5000,
      listen_timeout: 3000,
      // Auto-restart on crash
      autorestart: true,
      max_restarts: 10,
      restart_delay: 4000,
    },
    {
      name: 'topup-frontend',
      script: 'node_modules/.bin/next',
      args: 'start',
      cwd: './frontend',
      instances: 2,
      exec_mode: 'cluster',
      watch: false,
      max_memory_restart: '500M',
      env: {
        NODE_ENV: 'development',
        PORT: 3000,
      },
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
      error_file: '../logs/frontend-error.log',
      out_file: '../logs/frontend-out.log',
      time: true,
      autorestart: true,
    },
  ],
};
