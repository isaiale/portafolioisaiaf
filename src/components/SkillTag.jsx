import React from "react";

const SkillTag = ({ skill }) => {
  return (
    <span className="bg-secondary text-surface font-medium text-sm px-4 py-1 rounded-lg shadow-md">
      {skill}
    </span>
  );
};

export default SkillTag;