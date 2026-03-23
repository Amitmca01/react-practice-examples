import React, { useState } from "react";

const Stopwatch = () => {
  const [time, setTime] = useState({ hr: 0, min: 0, sec: 0, milli: 0 });
  const [status, setStatus] = useState();

  // Define variable for all time format here:
  let updHr = time.hr;
  let updMin = time.min;
  let updSec = time.sec;
  let upMilli = time.milli;

  const start = () => {
    myFun();
    setStatus(setInterval(myFun, 10));
  };
  const stop = () => {
    clearInterval(status);
  };
  const reset = () => {
    clearInterval(status); // stop karna
    setTime({ hr: 0, min: 0, sec: 0, milli: 0 }); // reset karna
  };

  const myFun = () => {
    if (upMilli === 100) {
      upMilli = 0;
      updSec++;
    }
    if (updSec === 60) {
      updSec = 0;
      updMin++;
    }
    if (updMin === 60) {
      updMin = 0;
      updHr++;
    }
    upMilli++;
    console.log(`Time: ${updHr}:${updMin}:${updSec}:${upMilli}`);
    return setTime({ hr: updHr, min: updMin, sec: updSec, milli: upMilli });
  };

  return (
    <>
      {" "}
      <span>
        <strong>Heading:</strong> Timmer:
      </span>
      <section className="stopWatch">
        <div className="btnSpace">
          <h1>
            {time.hr + ":" + time.min + ":" + time.sec + ":" + time.milli}
          </h1>
        </div>
        <div className="buttons">
          <button className="start" onClick={start}>
            Start
          </button>
          <button className="stop" onClick={stop}>
            Stop
          </button>
          <button className="reset" onClick={reset}>
            reset
          </button>
        </div>
      </section>
    </>
  );
};

export default Stopwatch;
