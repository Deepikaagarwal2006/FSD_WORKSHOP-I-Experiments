import express from "express";
import { buildSchema } from "graphql";
import { graphqlHTTP } from "express-graphql";

// Sample student records
const students = [
  { id: "1", name: "Aarav", age: 20, branch: "CSE" },
  { id: "2", name: "Diya", age: 21, branch: "IT" },
];

// GraphQL schema definition
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }
`);

// Resolver functions
const rootValue = {
  students: () => students,
  student: ({ id }) => students.find((student) => student.id === id) || null,
};

const app = express();
const PORT = process.env.PORT || 4000;

app.get("/", (_req, res) => {
  res.json({
    message: "GraphQL API is running. Visit /graphql to open GraphiQL.",
  });
});

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    rootValue,
    graphiql: true,
  })
);

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
