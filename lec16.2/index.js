import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

let users = [
  {
    name: "Sarvjeet",
    email: "sarvjeet3@gmail.com",
    phone: 9999
  },
  {
    name: "aqua",
    email: "aquanox333@gmail.com",
    phone: 8888
  },
  {
    name: "user",
    email: "user3@gmail.com",
    phone: 77777
  }
];

const typeDefs = `
  type User {
    phone: Int
    email: String
    name: String
  }

  type Query {
    Users: [User]
    User: User
  }
`;

const resolvers = {
  Query: {
    Users: () => {
      return users;
    },
    User: () => {
      return users[0];
    }
  }
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

await startStandaloneServer(server, {
  listen: { port: 4000 },
});

console.log("Server started on port 4000");