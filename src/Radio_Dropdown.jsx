import { useState } from "react";

function Radio_Dropdown() {
  const [gender, setGender] = useState("");
  const[city,setCity]= useState("delhi")
  return (
    <>
      <h1>Handel Radio button and Dropdown</h1>
      <h4>Select Gender</h4>
      {/* Here name hould be same other wise both the element will be selected */}
      <input
        type="radio"
        value={"male"}
        onChange={(event) => setGender(event.target.value)}
        name="Gender"
        id="male"
      />
      <label>Male</label>
      <input
        type="radio"
        value={"female"}
        onChange={(event) => setGender(event.target.value)}
        name="Gender"
        id="female"
      />
      <label>Female</label>

      <h2>Slected Gender is: {gender}</h2>

      <h1>SELECT CITY:</h1>
      <select  onChange={(event)=>setCity(event.target.value)}>
        <option value="noida">Noida</option>
        <option value="gurgao">Gurgao</option>
        <option value="bbsr">BBSR</option>
      </select>
    </>
  );
}

export default Radio_Dropdown;
