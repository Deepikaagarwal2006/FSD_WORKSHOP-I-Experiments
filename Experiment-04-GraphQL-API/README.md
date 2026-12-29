# Experiment 4: Building a Basic GraphQL API

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Set up a basic GraphQL API using `graphql` and `express-graphql` integrated with Express.js, define a `Student` type and query resolvers, and test queries via GraphiQL and HTTP requests.

## Files
- `package.json` — ES module project configuration and dependencies (`express@4`, `graphql`, `express-graphql`).
- `server.js` — Express server exposing the `/graphql` endpoint with GraphiQL enabled.

## Steps to Run
```bash
cd Experiment-04-GraphQL-API
npm install
node server.js
```
Open `http://localhost:4000/graphql` in a browser and execute:
```graphql
query {
  students {
    id
    name
    age
    branch
  }
}
```
Single-student query:
```graphql
query {
  student(id: "1") {
    name
    branch
  }
}
```

## Output
Screenshot saved at [`../output/Experiment-04.png`](../output/Experiment-04.png).

## Result
The GraphQL API ran successfully on `http://localhost:4000/graphql`. Queries for all students and a single student by ID returned only the requested fields in structured JSON format.
