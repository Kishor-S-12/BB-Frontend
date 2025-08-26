import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/Home';
import TeamList from './components/TeamList';
import PlayerList from './components/PlayerList';
import MatchList from './components/MatchList';
import NewsList from "./components/NewsList";


function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/teams" element={<TeamList />} />
        <Route path="/players" element={<PlayerList />} />
        <Route path="/matches" element={<MatchList />} />
        <Route path="/news" element={<NewsList />} /> 
      </Routes>
    </Router>
  );
}

export default App;
