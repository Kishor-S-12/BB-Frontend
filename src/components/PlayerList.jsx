import React, { useEffect, useState } from "react";
import axios from "axios";
import "./PlayerList.css";

const PlayerList = () => {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    const fetchPlayers = async () => {
      try {
        const res = await axios.get("https://bb-backend-0or1.onrender.com/api/players");
        setPlayers(res.data);
      } catch (err) {
        console.error("Error fetching players:", err);
      }
    };
    fetchPlayers();
  }, []);

  return (
    <div className="player-page container-fluid">
      <h1>Players</h1>
      <div className="row g-4">
        {players.map((player) => (
          <div key={player._id} className="col-12 col-sm-6 col-md-4 col-lg-3">
            <div className="player-card">
              <h4 className="player-name">{player.name}</h4>
              <p className="player-detail">Age: {player.age}</p>
              <p className="player-detail">Position: {player.position}</p>
              <p className="player-team">Team: {player.team?.name || "N/A"}</p>
            </div>
          </div>
        ))}
      </div>
      {players.length === 0 && (
        <div className="text-center py-5">
          <h3 className="fw-semibold mb-2" style={{ color: "#fff" }}>
            Loading Players...
          </h3>
        </div>
      )}
    </div>
  );
};

export default PlayerList;
