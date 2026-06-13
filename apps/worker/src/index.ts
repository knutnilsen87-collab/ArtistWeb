const queueNames = ["render", "audio", "provider", "analytics-sync"];

console.log("Echo Groove worker ready");
console.log(`Registered local queues: ${queueNames.join(", ")}`);
console.log("Private v1 uses synchronous local render generation; replace this with BullMQ or Inngest when Redis is configured.");
