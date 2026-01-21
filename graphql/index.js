// // import express from "express";
// // import bodyParser from "body-parser";
// // import { connectRabbit } from "./rabbit.js";
// // import Router from "./route/service.js";
// // import dotenv from 'dotenv';

// // dotenv.config();   // MUST BE FIRST


// // const app = express();
// // app.use(bodyParser.json());


// // app.use("/", Router);

// // connectRabbit();

// // app.listen(process.env.PORT, () => console.log(`AIMAS running on port ${process.env.PORT}`));

// import express from "express";
// import bodyParser from "body-parser";
// import dotenv from "dotenv";
// import { createHandler } from "graphql-http/lib/use/express";
// import { buildSchema } from "graphql";

// import { connectRabbit } from "./rabbit.js";
// import { typeDefs } from "./graphql/schema.js";
// import { resolvers } from "./graphql/resolver.js";

// console.log("🔥 ROOT INDEX.JS (GRAPHQL) IS RUNNING");

// dotenv.config();

// const app = express();

// // build schema
// const schema = buildSchema(typeDefs);

// // flatten mutations
// const root = {
//   ...resolvers.Mutation,
//   ...resolvers.Query,
// };

// async function start() {
//   await connectRabbit();

//   app.use(
//     "/graphql",
//     bodyParser.json(),
//     createHandler({
//       schema,
//       rootValue: root,
//     })
//   );

//   app.get("/", (_, res) => {
//     res.json({
//       status: "OK",
//       graphql: "/graphql",
//     });
//   });

//   app.listen(process.env.PORT, () => {
//     console.log(`🚀 Server running on port ${process.env.PORT}`);
//   });
// }

// start();
