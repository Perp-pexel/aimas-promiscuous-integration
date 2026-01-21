// rabbit.js
import amqp from "amqplib";

let channel;

export async function connectRabbit() {
  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URL || "amqp://localhost");
    channel = await connection.createChannel();

    // Declare all your exchanges here
    await channel.assertExchange("auth_events", "topic", { durable: true });
    await channel.assertExchange("data_exchange", "topic", { durable: true });
    await channel.assertExchange("training_updates", "topic", { durable: true });
    await channel.assertExchange("analytics_logs", "topic", { durable: true });
    await channel.assertExchange("notifications", "topic", { durable: true });

    console.log("🐇 RabbitMQ connected and exchanges declared");
  } catch (err) {
    console.error("❌ Failed to connect RabbitMQ:", err);
    throw err;
  }
}

export function getChannel() {
  if (!channel) throw new Error("RabbitMQ channel not initialized");
  return channel;
}
