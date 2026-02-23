import React, { useState } from "react";
import { getRandomJoke } from "../../api";
import Loader from "../common/Loader";

const JokeSection = () => {
  const [joke, setJoke] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchJoke = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getRandomJoke();
      setJoke(response.data.value);
    } catch (err) {
      setError("Error obteniendo el chiste");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2>API Externa - Chuck Norris</h2>
      <button onClick={fetchJoke}>Obtener chiste</button>

      {loading && <Loader />}
      {error && <p style={{ color: "red" }}>{error}</p>}
      {joke && <p>{joke}</p>}
    </div>
  );
};

export default JokeSection;