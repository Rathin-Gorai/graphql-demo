import {  gql } from "@apollo/client"; 
import { useMutation, useQuery } from "@apollo/client/react";

const GET_USERS = gql`
  query {
    users {
      id
      name
      email
    } 
  }
`;
const GET_DEPT = gql`
query{
  departments{
    id
    name 
    description
  }
}
`;

const ADD_USER = gql`
  mutation ($name: String!, $email: String!) {
    addUser(name: $name, email: $email) {
      id
      name
      email
    }
  }
`;
const ADD_DEPT = gql`
mutation ($name: String!, $description: String!) {
  addDepartment(name: $name, description: $description) { 
    name
    description
  } 
}`;

function UserList() {
  const { loading, error, data, refetch } = useQuery(GET_USERS);
  const {data:deptData,refetch:refetchDept}=useQuery(GET_DEPT); 
  const [addUser] = useMutation(ADD_USER);
  const [addDept] = useMutation(ADD_DEPT);

  const handleAdd = async () => {
    await addUser({ variables: { name: "New User", email: "new@example.com" } });
    refetch();
  };
  const addDepartment = async () => {
    await addDept({ variables: { name: "New Dept", description: "Employee" } });
    refetchDept();
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error 😢</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h2>User List</h2>
      <ul>
        {data.users.map((u) => (
          <li key={u.id}>
            {u.name} ({u.email})
          </li>
        ))}
        {deptData?.departments.map((d) => (
          <li key={d.id}>
            {d.name} ({d.description})
          </li>
        ))}
      </ul>
      <button onClick={handleAdd}>➕ Add User</button>
      <button onClick={addDepartment}>➕ Add Dept</button>
    </div>
  );
}

export default function App() {
  return <UserList />;
}
