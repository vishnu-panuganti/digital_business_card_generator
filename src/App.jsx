import { useState, useRef } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./App.css"; //Imports your CSS styles so the page looks the way you designed it.

function App() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const [phoneNumber, setPhoneNumber] = useState("");

  const [linkedin, setLinkedin] = useState("");

  const [github, setGithub] = useState("");
const cardRef = useRef(null);

const downloadPDF = async () => {
  const card = cardRef.current;

  const canvas = await html2canvas(card);

  const imgData = canvas.toDataURL("image/png");

  const pdf = new jsPDF("p", "mm", "a4");

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

  pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);

  pdf.save("business-card.pdf");
};
  return (
    <div className="app">
      <h1>Digital Business Card Generator</h1>
      <div className="container">
        <div className="form">
          <h2>user form </h2>
          <div>
            <input
              type="text"
              value={fullName}
              onChange={(event) => setFullName(event.target.value)}
              placeholder="enter your name"
            />
          </div>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="enter valid email"
          />
          <div>
            <div>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(event) => setPhoneNumber(event.target.value)}
                placeholder="phone number"
              />
            </div>

            <div>
              <input
                type="url"
                value={linkedin}
                onChange={(event) => setLinkedin(event.target.value)}
                placeholder="https://linkedin.com/in/yourname"
              />
            </div>
            <div>
              <input
                type="url"
                value={github}
                onChange={(event) => setGithub(event.target.value)}
                placeholder="https://github.com/yourusername"
              />
            </div>
          </div>
        </div>

        <div className="preview">
          <h2>Card Preview</h2>

          <div className="business-card" ref={cardRef}> 
            <h3>{fullName || "Your Name"}</h3>

            <p>{email || "your@email.com"}</p>

            <p>{phoneNumber || "+91 XXXXX XXXXX"}</p>

            <p>{linkedin || "LinkedIn Profile"}</p>

            <p>{github || "GitHub Profile"}</p>
          </div>
              <button onClick={downloadPDF}>
    Download PDF
  </button>
</div>
          
        </div>
      
    </div>
  );
}

export default App;
