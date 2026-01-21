// graphql/schema.js
export const typeDefs = `#graphql
type Response {
  message: String!
}

type Mutation {
  verifyUser(token: String!): Response!
  processData(datasetId: String!): Response!
  trainModel(datasetId: String!): Response!
  logAnalytics(action: String!, datasetId: String!): Response!
  sendNotification(message: String!): Response!
}

type Query {
  _health: String
}
`;
