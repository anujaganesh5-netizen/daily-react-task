import React, { useState, useEffect } from "react";
import "../App.css";

function Demo() {
  const [users, setUsers] = useState([]);
  async function getAllUsers() {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.log(error, "Error");
    }
  }

  useEffect(() => {
    getAllUsers();
  }, []);

  const result = users.map((e, data) => {
    const { id, name, username, email } = e;
    return (
      <div >
        <div key={id} className="container">
          <h1>{name}</h1>

          <p>{username}</p>
          <p>{email}</p>
        </div>
      </div>
    );
  });
  return <div className="main">{result}</div>;
}

export default Demo;
