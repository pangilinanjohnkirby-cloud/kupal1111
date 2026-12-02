
import React from "react";
import "./cards.css";

function TeamCard({ fullName, role, bio, imageUrl }) {
  return (
    <div className="card h-100 text-center border-0 shadow-sm">
      <div className="card-body p-4">
        <img
          src={imageUrl}
          alt={fullName}
          className="rounded-circle team-photo mb-3"
        />

        <h5 className="card-title mb-1">{fullName}</h5>

        <p className="text-primary fw-semibold">{role}</p>

        <p className="card-text text-secondary">{bio}</p>
      </div>
    </div>
  );
}

export default TeamCard;
