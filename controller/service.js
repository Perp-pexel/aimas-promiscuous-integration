// import axios from "axios";
// import { getChannel } from "../graphql/rabbit.js";

// // AUTH CONTROLLER
// export const verifyUser = async (req, res) => {
//   const { token } = req.body;
//   try {
//     const ch = getChannel();
//     if (ch)
//       ch.publish("auth_events", "", Buffer.from(JSON.stringify({ token })));

//     await axios.post(`${process.env.BASE_URL}/data/process`, { token });
//     res.json({ message: "✅ User verified and propagated" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // DATA CONTROLLER
// export const processData = async (req, res) => {
//   const { datasetId, token } = req.body;
//   try {
//     const ch = getChannel();
//     if (ch)
//       ch.publish(
//         "data_exchange",
//         "",
//         Buffer.from(JSON.stringify({ datasetId, status: "processed" })),
//       );

//     await axios.post(`${process.env.BASE_URL}/model/train`, { datasetId });
//     await axios.post(`${process.env.BASE_URL}/analytics/log`, {
//       action: "data_processed",
//       datasetId,
//     });

//     res.json({ message: "✅ Data processed and propagated" });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // MODEL CONTROLLER
// export const trainModel = async (req, res) => {
//   const { datasetId } = req.body;
//   try {
//     const ch = getChannel();
//     if (ch)
//       ch.publish(
//         "training_updates",
//         "",
//         Buffer.from(JSON.stringify({ datasetId, status: "training_started" })),
//       );

//     await axios.post(`${process.env.BASE_URL}/notify/send`, {
//       message: `Training started for ${datasetId}`,
//     });

//     res.json({ message: `✅ Model training initiated for ${datasetId}` });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // ANALYTICS CONTROLLER
// export const logAnalytics = async (req, res) => {
//   const { action, datasetId } = req.body;
//   try {
//     const ch = getChannel();
//     if (ch)
//       ch.publish(
//         "analytics_logs",
//         "",
//         Buffer.from(JSON.stringify({ action, datasetId })),
//       );

//     res.json({ message: `✅ Analytics logged for action: ${action}` });
//   } catch (err) {
//     res.status(500).json({ error: err.message });
//   }
// };

// // NOTIFICATION CONTROLLER
// export const sendNotification = async (req, res) => {
//   const { message } = req.body;
//   console.log(" Notification:", message);
//   res.json({ message: `✅ Notification sent: ${message}` });
// };
