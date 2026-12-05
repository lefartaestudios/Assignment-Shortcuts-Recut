// Optional Node worker-thread placeholder for future background tasks.
// The current website runs without a worker.
const { parentPort } = require("node:worker_threads");
if (parentPort) parentPort.on("message", message => {
  if (message && message.type === "ping") parentPort.postMessage({ type: "pong", timestamp: Date.now() });
});
