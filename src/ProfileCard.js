import React from 'react';

const ProfileCard = ({ name, bio, profilePicture }) => {
  return (
    <div className="profile-card">
      <img src={profilePicture} alt={name} />
      <h2>{name}</h2>
      <p>{bio}</p>
      <div className="tag">Blueforge Digital 🚀</div>
    </div>
  );
};

export default ProfileCard;