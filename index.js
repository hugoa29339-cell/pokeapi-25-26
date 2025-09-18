// Entrypoint principal: arranca el servidor usando la API exportada por `server.js`
const { start } = require('./server');

const PORT = process.env.PORT || 3000;
const server = start(PORT);

// Graceful shutdown
function shutdown(signal) {
	console.log(`${signal} received: closing server`);
	server.close(err => {
		if (err) {
			console.error('Error closing server', err);
			process.exit(1);
		}
		console.log('Server closed');
		process.exit(0);
	});
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));
