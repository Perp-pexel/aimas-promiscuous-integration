import { getChannel } from "../rabbit.js";

export const resolvers = {
  Query: {
    _health: () => "OK",
  },

  Mutation: {
    // AUTH
    verifyUser: async (_, { token }) => {
      if (!token) throw new Error("No token provided");

      const ch = getChannel();
      if (!ch) throw new Error("RabbitMQ channel unavailable");

      const payload = {
        token,
        source: "external",
        timestamp: new Date().toISOString(),
      };

      try {
        await ch.assertExchange("auth_events", "topic", { durable: true });
        ch.publish(
          "auth_events",
          "auth.verify",
          Buffer.from(JSON.stringify(payload)),
          { persistent: true }
        );
        console.log("📨 auth.verify event sent:", payload);
      } catch (err) {
        console.error("❌ Failed to publish auth.verify event:", err);
        throw new Error("Failed to send auth event");
      }

      return { message: "✅ User verification event published" };
    },

    // DATA
    processData: async (_, { datasetId }) => {
      if (!datasetId) throw new Error("No datasetId provided");

      const ch = getChannel();
      if (!ch) throw new Error("RabbitMQ channel unavailable");

      const payload = {
        datasetId,
        status: "processed",
        timestamp: new Date().toISOString(),
      };

      try {
        await ch.assertExchange("data_exchange", "topic", { durable: true });
        ch.publish(
          "data_exchange",
          "data.processed",
          Buffer.from(JSON.stringify(payload)),
          { persistent: true }
        );
        console.log("📨 data.processed event sent:", payload);
      } catch (err) {
        console.error("❌ Failed to publish data.processed event:", err);
        throw new Error("Failed to process dataset");
      }

      return { message: "✅ Dataset processed event published" };
    },

    // MODEL
    trainModel: async (_, { datasetId }) => {
      if (!datasetId) throw new Error("No datasetId provided");

      const ch = getChannel();
      if (!ch) throw new Error("RabbitMQ channel unavailable");

      const payload = {
        datasetId,
        status: "training_started",
        timestamp: new Date().toISOString(),
      };

      try {
        await ch.assertExchange("training_updates", "topic", { durable: true });
        ch.publish(
          "training_updates",
          "model.train.start",
          Buffer.from(JSON.stringify(payload)),
          { persistent: true }
        );
        console.log("📨 model.train.start event sent:", payload);
      } catch (err) {
        console.error("❌ Failed to publish model.train.start event:", err);
        throw new Error("Failed to start training");
      }

      return { message: `✅ Training started for ${datasetId}` };
    },

    // ANALYTICS
    logAnalytics: async (_, { action, datasetId }) => {
      if (!action) throw new Error("No action provided");

      const ch = getChannel();
      if (!ch) throw new Error("RabbitMQ channel unavailable");

      const payload = {
        action,
        datasetId,
        timestamp: new Date().toISOString(),
      };

      try {
        await ch.assertExchange("analytics_logs", "topic", { durable: true });
        ch.publish(
          "analytics_logs",
          "analytics.event",
          Buffer.from(JSON.stringify(payload)),
          { persistent: true }
        );
        console.log("📨 analytics.event sent:", payload);
      } catch (err) {
        console.error("❌ Failed to publish analytics.event:", err);
        throw new Error("Failed to log analytics event");
      }

      return { message: `✅ Analytics event logged: ${action}` };
    },

    // NOTIFICATION
    sendNotification: async (_, { message }) => {
      if (!message) throw new Error("No message provided");

      const ch = getChannel();
      if (!ch) throw new Error("RabbitMQ channel unavailable");

      const payload = {
        message,
        timestamp: new Date().toISOString(),
      };

      try {
        await ch.assertExchange("notifications", "topic", { durable: true });
        ch.publish(
          "notifications",
          "notify.send",
          Buffer.from(JSON.stringify(payload)),
          { persistent: true }
        );
        console.log("📨 notify.send event sent:", payload);
      } catch (err) {
        console.error("❌ Failed to publish notify.send event:", err);
        throw new Error("Failed to send notification");
      }

      return { message: "✅ Notification event published" };
    },
  },
};
