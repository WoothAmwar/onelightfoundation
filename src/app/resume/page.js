import React from "react";

const ResumePage = () => {
  const pdfUrl = `/Nur_Kader_resume.pdf`;
  return (
    <div style={{ width: "100%", height: "100vh" }}>
      <iframe
        title="Nur Kader Resume"
        src={pdfUrl}
        style={{ border: "none", width: "100%", height: "100%" }}
      />
    </div>
  );
};

export default ResumePage;
