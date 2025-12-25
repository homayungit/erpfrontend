import React, { useState } from "react";
//import logo from ".svn";
import * as xlsx from "xlsx";

function App() {
  const [items, setItems] = useState([]);

  const readExcel = (file) => {
    const promise = new Promise((resolve, reject) => {
      const fileReader = new FileReader();
      fileReader.readAsArrayBuffer(file);

      fileReader.onload = (e) => {
        const bufferArray = e.target.result;

        const wb = xlsx.read(bufferArray, { type: "buffer" });

        const wsname = wb.SheetNames[0];

        const ws = wb.Sheets[wsname];

        const data = xlsx.utils.sheet_to_json(ws);

        resolve(data);
      };

      fileReader.onerror = (error) => {
        reject(error);
      };
    });

    promise.then((d) => {
      setItems(d);
      console.log(d);
      
    });
  };

  return (
    <div>
      <input
        type="file"
        onChange={(e) => {
          const file = e.target.files[0];
          readExcel(file);
        }}
      />

      <table className="table container">
      <thead>
        <tr>
          <th scope="col">Buyer</th>
          <th scope="col">Year</th>
          <th scope="col">Season</th>
          <th scope="col">Style</th>
          <th scope="col">PO No</th>
          <th scope="col">Delevery Date</th>
          <th scope="col">Color</th>
          <th scope="col">ModelCode</th>
          <th scope="col">Size Group</th>
          <th scope="col">Size</th>
          <th scope="col">Quantity</th>
          <th scope="col">Unit</th>
        </tr>
      </thead>
      <tbody>
        {items.map((d) => (
          <tr key={d.Size}>
            <th>{d.Buyer}</th>
            <th>{d.Year}</th>
            <td>{d.Season}</td>
            <td>{d.Style}</td>
            <td>{d.PONO}</td>
            <td>{d.DeleveryDate}</td>
            <td>{d.Color}</td>
            <td>{d.ModelCode}</td>
            <td>{d.SizeGroup}</td>
            <td>{d.Size}</td>
            <td>{d.Quantity}</td>
            <td>{d.Unit}</td>
          </tr>
        ))}
      </tbody>
    </table>
    </div>
  );
}

export default App;
