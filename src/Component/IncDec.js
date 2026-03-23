import React, { useEffect, useState } from "react";

const IncDec = () => {
  const [num, setNum] = useState(0);

  //increment function START
  const increment = () => {
    setNum(num + 1);
  };
  //increment function END

  //decrement function START
  const decrement = () => {
    if (num === 0) {
      alert("0 not be decresed");
    } else {
      setNum(num - 1);
    }
  };
  //decrement function END

  useEffect(() => {
    console.log("Running UseEffect..");
  }, []);

  return (
    <>
      <section className="incDecNum">
        <h2>incDecNum Component....</h2>
        <h3>{num}</h3>
        <button onClick={increment}>Increment</button>
        <button onClick={decrement}>Decrement</button>
      </section>
    </>
  );
};

export default IncDec;
