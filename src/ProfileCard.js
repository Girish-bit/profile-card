import React from "react";

const ProfileCard = ({ name = "Guest User", bio = "No bio available", profilePicture }) => {
  return (
    <div className="profile-card" style={{ border: "1px solid #ddd", padding: "10px", borderRadius: "8px" }}>
      
      <img 
        src={profilePicture || "giri.png"} 
        alt={name} 
        style={{ width: "100px", borderRadius: "50%" }} 
      />

      <h3>{name}</h3>
      <p>{bio}</p>

      <span style={{ fontSize: "12px", color: "#555" }}>
        🚀 Learning Git Branches
      </span>

    </div>
  );
};

export default ProfileCard;