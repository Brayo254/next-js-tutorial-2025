import React from "react";

export const metadata = {
  title: "About Brian",
};

const date = new Date();
const myTime = date.toLocaleTimeString();
const About = () => {
  console.log("About server components");
  return (
    <>
      <h1> About page</h1>;
      <h2>The time is {myTime}</h2>
    </>
  );
};

export default About;
