import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MatchList.css";

const MatchList = () => {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const res = await axios.get("https://bb-backend-0or1.onrender.com/api/matches");
        setMatches(res.data);
      } catch (err) {
        console.error("Error fetching matches:", err);
      }
    };
    fetchMatches();
  }, []);

  return (
    <div className="match-page">
      <div className="container text-center">
        <h1 className="mb-3 text-white">Upcoming Matches</h1>
        <p className="mb-5 text-light">Don't miss any action from the court!</p>
        <div className="row g-4">
          {matches.map((match) => (
            <div className="col-12 col-md-6 col-lg-3" key={match._id}>
              <div className="match-card">
                <h4 className="team-name">{match.teamA?.name}</h4>
                <div className="vs-text">VS</div>
                <h4 className="team-name">{match.teamB?.name}</h4>
                <p className="match-detail">{new Date(match.date).toDateString()}</p>
                <p className="match-time">7:30 PM</p>
                <p className="match-city">{match.teamA?.city}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MatchList;
