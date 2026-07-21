import { useState } from "react";

type TextFormProps = {
  heading: string;
  mode: "light" | "dark";
};

export default function TextForm({
  heading,
  mode,
}: TextFormProps) {
  const [text, setText] = useState("");

  // Convert to Upper Case
  const handleUpClick = () => {
    setText(text.toUpperCase());
  };

  // Convert to Lower Case
  const handleLoClick = () => {
    setText(text.toLowerCase());
  };

  // Clear Text
  const handleClearClick = () => {
    setText("");
  };

  // Copy Text
  const handleCopyClick = () => {
    navigator.clipboard.writeText(text);
  };

  // Remove Extra Spaces
  const handleExtraSpaces = () => {
    const newText = text.split(/\s+/).join(" ").trim();
    setText(newText);
  };

  // Handle Text Change
  const handleOnChange = (
    event: React.ChangeEvent<HTMLTextAreaElement>
  ) => {
    setText(event.target.value);
  };

  const words =
    text.trim() === "" ? 0 : text.trim().split(/\s+/).length;

  return (
    <>
      <div
        className="container my-3"
        style={{
          color: mode === "dark" ? "white" : "black",
        }}
      >
        <h1>{heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            id="exampleFormControlTextarea1"
            rows={8}
            value={text}
            onChange={handleOnChange}
            style={{
              backgroundColor: mode === "dark" ? "#042743" : "white",
              color: mode === "dark" ? "white" : "black",
              border:
                mode === "dark"
                  ? "1px solid white"
                  : "1px solid #ced4da",
            }}
          ></textarea>
        </div>

        <button className="btn btn-primary" onClick={handleUpClick}>
          Convert to Upper Case
        </button>

        <button
          className="btn btn-primary ms-2"
          onClick={handleLoClick}
        >
          Convert to Lower Case
        </button>

        <button
          className="btn btn-danger ms-2"
          onClick={handleClearClick}
        >
          Clear Text
        </button>

        <button
          className="btn btn-success ms-2"
          onClick={handleCopyClick}
        >
          Copy Text
        </button>

        <button
          className="btn btn-warning ms-2"
          onClick={handleExtraSpaces}
        >
          Remove Extra Spaces
        </button>
      </div>

      <div
        className="container my-3"
        style={{
          color: mode === "dark" ? "white" : "black",
        }}
      >
        <h2>Your Text Summary</h2>

        <p>
          {words} words and {text.length} characters
        </p>

        <p>{(0.008 * words).toFixed(3)} Minutes read</p>

        <h2>Preview</h2>

        <p>{text.length > 0 ? text : "No text to preview"}</p>
      </div>
    </>
  );
}