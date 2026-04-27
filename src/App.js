import React from 'react';
import ProfileCard from './ProfileCard';
import './App.css';

const App = () => {
  return (
    <div className="App">
      <ProfileCard
        name="Girish G"
        bio="CSE student, startup founder, and hackathon team lead. Founder of Blueforge Digital, passionate about building scalable tech solutions, leading innovative teams, and turning ideas into impactful products."
        profilePicture="giri.png" // replace with your real image
      />
    </div>
  );
};

export default App;