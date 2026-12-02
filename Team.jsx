import React from "react";
import PageHeader from "./PageHeader.jsx";
import TeamCard from "./TeamCard.jsx";
import { teamMembers } from "./data.js";

function Team() {
  return (
    <>
      <PageHeader
        title="Our Team"
        subtitle="Passionate people, great coffee"
      />

      <section className="container">
        <div className="row g-4">
          {teamMembers.map((member) => (
            <div className="col-12 col-md-6 col-lg-3" key={member.id}>
              <TeamCard
                fullName={member.fullName}
                role={member.role}
                bio={member.bio}
                imageUrl={member.imageUrl}
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default Team;
