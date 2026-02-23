import React from "react";
import JokeSection from "../components/joke/JokeSection";
import UserCRUD from "../components/users/UserCRUD";

const Home = () => (
  <div style={{ padding: "20px" }}>
    <h1>Proyecto Fullstack</h1>
    <JokeSection />
    <hr />
    <UserCRUD />
  </div>
);

export default Home;