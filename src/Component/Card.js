import React from "react";
import card_img from "../images/nature.jpg";
import card_img1 from "../images/img (1).jpg";
import card_img2 from "../images/img (2).jpg";
import card_img3 from "../images/img (3).jpg";
import card_img4 from "../images/img (4).jpg";

const Card = () => {
  return (
    <>
      <span>
        <strong>Heading:</strong> How to Access Images:
      </span>
      <section className="CardGall">
        <h2>Card Gallery..</h2>
        <img src={card_img} width="200px"></img>
        <img src={card_img1} width="200px"></img>
        <img src={card_img2} width="200px"></img>
        <img src={card_img3} width="200px"></img>
        <img src={card_img4} width="200px"></img>
      </section>
    </>
  );
};

export default Card;
