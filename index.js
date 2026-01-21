import dotenv from "dotenv";
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";

import { typeDefs } from "./graphql/schema.js";
import { resolvers } from "./graphql/resolver.js";
import { connectRabbit } from "./rabbit.js";

dotenv.config();

async function startServer() {
  // Connect RabbitMQ
  await connectRabbit();

  // Create Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    introspection: true, // Playground enabled
  });

  // Start standalone server (built-in HTTP, no Express needed)
  const { url } = await startStandaloneServer(server, {
    listen: { port: process.env.PORT },
    context: async ({ req }) => ({
      token: req.headers.authorization || null,
    }),
  });

  console.log(`🚀 Server running at ${url}`);
  console.log(`🟢 Playground available at ${url}`);
}

startServer();