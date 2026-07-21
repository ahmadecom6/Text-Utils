import { useState } from "react";

type AboutProps = {
  mode: "light" | "dark";
};

export default function About({ mode }: AboutProps) {
  // About page ka apna toggle
  const [myStyle, setMyStyle] = useState({
    color: "white",
    backgroundColor: "black",
    border: "2px solid white",
  });

  const [btnText, setBtnText] = useState("Enable Light Mode");

  const toggleStyle = () => {
    if (myStyle.color === "white") {
      setMyStyle({
        color: "black",
        backgroundColor: "white",
        border: "2px solid black",
      });

      setBtnText("Enable Dark Mode");
    } else {
      setMyStyle({
        color: "white",
        backgroundColor: "black",
        border: "2px solid white",
      });

      setBtnText("Enable Light Mode");
    }
  };

  return (
    <div
      className="container my-3"
      style={{
        color: mode === "dark" ? "white" : "black",
      }}
    >
      <h2>About Us</h2>

      <div className="accordion" id="accordionExample">
        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseOne"
              style={myStyle}
            >
              Analyze Your Text
            </button>
          </h2>

          <div
            id="collapseOne"
            className="accordion-collapse collapse show"
          >
            <div className="accordion-body" style={myStyle}>
              TextUtils helps you analyze text efficiently. You can convert
              text to uppercase, lowercase, remove extra spaces, copy text,
              and clear text instantly.
            </div>
          </div>
        </div>

        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseTwo"
              style={myStyle}
            >
              Free to Use
            </button>
          </h2>

          <div
            id="collapseTwo"
            className="accordion-collapse collapse"
          >
            <div className="accordion-body" style={myStyle}>
              TextUtils is completely free and works directly in your browser.
            </div>
          </div>
        </div>

        <div className="accordion-item" style={myStyle}>
          <h2 className="accordion-header">
            <button
              className="accordion-button collapsed"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#collapseThree"
              style={myStyle}
            >
              Browser Compatible
            </button>
          </h2>

          <div
            id="collapseThree"
            className="accordion-collapse collapse"
          >
            <div className="accordion-body" style={myStyle}>
              This application is built using React, TypeScript, Bootstrap and
              React Router, and works on all modern browsers.
            </div>
          </div>
        </div>
      </div>

      <div className="container my-3">
        <button
          type="button"
          className="btn btn-primary"
          onClick={toggleStyle}
        >
          {btnText}
        </button>
      </div>
    </div>
  );
}