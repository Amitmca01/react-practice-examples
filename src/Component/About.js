import React from "react";
import img from "../images/nature.jpg";

const About = (props) => {
  return (
    <>
      <section className="aboutPage">
        <span>
          <strong>Heading:</strong> Props Pass:
        </span>
        <h2>
          About Component created by : {props.name} {props.hobby}
          <br />
          <img src={img} alt="Nature" width="100%" />
        </h2>
      </section>
    </>
  );
};

export default About;
