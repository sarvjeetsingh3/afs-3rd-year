import { ApolloServer } from '@apollo/server';
import { startStandaloneServer } from '@apollo/server/standalone';

let users = [
  {
    id: "1",
    name: "Sarvjeet",
    email: "sarvjeet3@gmail.com",
    phone: 9999
  },
  {
    id:"2",
    name: "aqua",
    email: "aquanox333@gmail.com",
    phone: 8888
  },
  {
    id:"3",
    name: "user",
    email: "user3@gmail.com",
    phone: 77777
  }
];
let posts = [
  {
    id: "1",
    title: "First Post",
    content: "Hello World"
  },
  {
    id: "2",
    title: "Second Post",
    content: "Hello World "
  }
];
const typeDefs = `
  type User {
    id: ID!,
    phone: Int,
    email: String,
    name: String
  }

  type Query {
  Users: [User]
  User(id: ID!): User
  getPosts: [Post]
  getPostById(id: ID!): Post
}
    type Post {
  id: ID!
  title: String
  content: String
}
type Mutation {
  adduser(name: String, email: String, phone: Int, id: ID!): User
  deleteUser(id: ID!): User
  updateUser(id: ID!, name: String, email: String, phone: Int): User
  addPost(id: ID!, title: String, content: String): Post
  updatePost(id: ID!, title: String, content: String): Post
  deletePost(id: ID!): Post
}


`;

const resolvers = {
  Query: {
    Users: () => users,

    User: (_, args) => {
      return users.find(user => user.id === args.id);
    },

    getPosts: () => posts,

    getPostById: (_, { id }) => {
      return posts.find(p => p.id === id);
    }
  },

  Mutation: {
    adduser: (_, { name, email, phone, id }) => {
      users.push({ id, name, email, phone });
      return users[users.length - 1];
    },

    deleteUser: (_, { id }) => {
      const user = users.find(u => u.id === id);
      users = users.filter(u => u.id !== id);
      return user;
    },

    updateUser: (_, { id, name, email, phone }) => {
      const user = users.find(u => u.id === id);
      if (!user) return null;

      if (name) user.name = name;
      if (email) user.email = email;
      if (phone) user.phone = phone;

      return user;
    },

    addPost: (_, { id, title, content }) => {
      posts.push({ id, title, content });
      return posts[posts.length - 1];
    },

    updatePost: (_, { id, title, content }) => {
      const post = posts.find(p => p.id === id);
      if (!post) return null;

      if (title) post.title = title;
      if (content) post.content = content;

      return post;
    },

    deletePost: (_, { id }) => {
      const post = posts.find(p => p.id === id);
      posts = posts.filter(p => p.id !== id);
      return post;
    }
  }
};
const server = new ApolloServer({
  typeDefs,
  resolvers,
});

await startStandaloneServer(server, {
  listen: { port: 4001 },
});

console.log("Server started on port 4001");