import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Checkbox from "./Checkbox";
import Radio_Dropdown from "./Radio_Dropdown";
import UserData from "./UserData";

function App() {
  const users = [
    { name: "Mayuri", age: 30, id: 1 },
    { name: "shiv", age: 32, id: 2 },
    { name: "xyz", age: 31, id: 3 }
  ]

  return (
    <>
      <h1>Reuse Component in Loop</h1>

      {users.map((user) => (
        <UserData key={user.id} data={user} />
      ))}
    </>
  );
}

export default App;
