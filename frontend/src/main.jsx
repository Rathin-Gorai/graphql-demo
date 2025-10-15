import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { ApolloProvider } from "@apollo/client/react";
import { ApolloClient,  HttpLink,  InMemoryCache,  } from "@apollo/client";


// const client = new ApolloClient({
//   uri: "http://localhost:5000/graphql",
//   cache: new InMemoryCache(),
// });
const client = new ApolloClient({
  link: new HttpLink({ uri: "http://localhost:5000/graphql" }),
  cache: new InMemoryCache(),
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <ApolloProvider client={client}>
    <App />
  </ApolloProvider>
);
