import react, { useState } from "react";

const CheckState = () => {
  const [fruit, setFruit] = useState("Guava");

  const changeFruit = () => {
    setFruit("Papaya");
  };

  return (
    <>
      <h2>Click on button & change fruit name using Hooks</h2>
      <h3>{fruit}</h3>
      <button onClick={changeFruit}>Click</button>
    </>
  );
};

export default CheckState;
