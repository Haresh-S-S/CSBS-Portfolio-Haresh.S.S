// ===============================
// File: src/App.js
// ===============================
import React from "react";
import "./App.css";


import CoverPage from "./CoverPage";
import StudentDetails from "./StudentDetails";
import TableOfContents from "./TableOfContents";
import SelfIntroduction from "./SelfIntroduction";
import LearningArtifacts from "./LearningArtifacts";
import Reflections from "./Reflections";
import FacultyFeedback from "./FacultyFeedback";
import Certificates from "./Certificates";
import SelfEvaluation from "./SelfEvaluation";
import { useEffect } from "react";


export default function App() {
    useEffect(() => {
  const sections = document.querySelectorAll(".section");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach((section) => observer.observe(section));

  return () => observer.disconnect();
}, []);


return (
<div className="app">
<CoverPage />
<StudentDetails />
<TableOfContents />
<SelfIntroduction />
<LearningArtifacts />
<Reflections />
<FacultyFeedback />
<Certificates />
<SelfEvaluation />
</div>
);
}