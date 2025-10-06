"use client";
import React from "react";
import { useState } from "react";

export default function Dashboard() {
  const [name, setName] = useState("");
  console.log("Dashboard client component");

  return (
    <>
      <h1>Dashboard</h1>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Hello, {name} !</p>
    </>
  );
}
