import React, { useState } from "react";

const Clock = () => {
  const curTime = new Date().toLocaleTimeString();

  const [time, setTime] = useState(curTime);

  const update = () => {
    const curTime = new Date().toLocaleTimeString();
    setTime(curTime);
  };
  setInterval((curTime) => {
    update();
  }, 1000);

  return (
    <>
      <section className="digitalWatch">
        <span>
          <strong>Heading:</strong> Digital Watch:
        </span>
        <h2>Digital Watch Page/Component...</h2>
        <hr />
        <h2>CurrentTime: {curTime}</h2>
        <h2>{time}</h2>
      </section>
    </>
  );
};

export default Clock;
