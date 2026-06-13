import express from "express";
import dotenv from "dotenv";
import { graphqlHTTP } from "express-graphql";

import connectDB from "./config/db.js";

import schema from "./graphql/schema.js";
import root from "./graphql/resolvers.js";

dotenv.config();

await connectDB();

const app = express();

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue: root,
    graphiql: true,
  }),
);

app.listen(process.env.PORT, () => {
  console.log(`Server Running On Port ${process.env.PORT}`);
});
