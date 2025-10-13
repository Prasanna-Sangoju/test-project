import React from "react";
import "./Prasanna.css";

export function NewStart({ values = {}, className = "" }) {
  const { name = "", city = "" } = values;

  return (
    <div className={className || "memberCard"}>
      <h2>{name}</h2>
      <p className="member-sub-heading">{city}</p>
    </div>
  );
}

export default NewStart;
