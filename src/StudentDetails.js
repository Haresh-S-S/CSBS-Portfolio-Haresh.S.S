// ===============================
// File: src/components/StudentDetails.js
// ===============================
import SectionWrapper from "./SectionWrapper";


export default function StudentDetails() {
return (
<SectionWrapper title="Student Details">
<p><strong>Name:</strong> Haresh S S</p>
<p><strong>Programme:</strong> B.Tech – Computer Science and Business Systems</p>
<p><strong>Register Number:</strong> 111524202014 </p>
<p><strong>Institution:</strong> R.M.D Engineering College</p>
<p><strong>Email:</strong> hareshss2007@gmail.com</p>


<div className="resume-btn-wrapper">
<a href="/assets/Resume.docx" download className="resume-btn">
Download Resume
</a>
</div>
</SectionWrapper>
);
}