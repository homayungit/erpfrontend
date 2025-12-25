import "./styles.css";
import React, { useState } from "react";
import QrReader from "modern-react-qr-reader";

export default function RollStatusCheckByScan() {
  const [result, setResult] = useState(null);
  const handleScan = (data) => {
    setResult(null);
    debugger;
    if (data) {
      var result = data;
      console.log(result);
      setResult(data);
    }
  };

  const handleError = (err) => {
    console.error(err);
  };

  return (
    <div className="App">
      <h1>Scan with Mobile</h1>
      <h2>
        <div>
          <QrReader
            delay={300}
            // facingMode={"environment"}
            constraints={{
              facingMode: 'environment'
          }}
            onError={handleError}
            onScan={handleScan}
            style={{ width: "400px", height:"400px" }}
          />
          <p>{result}</p>
        </div>
      </h2>
    </div>
  );
}
