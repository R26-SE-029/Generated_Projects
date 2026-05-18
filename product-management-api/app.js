import { HTTPConnectionPool } from 'http';

// Increase the read timeout value in the HTTP request configuration
const pool = new HTTPConnectionPool({
  maxSockets: 10,
  keepAlive: true,
  timeout: 300 // Set a higher read timeout value, e.g., 300 seconds
});