import React, { useState, useEffect, useContext } from "react";

function MaterialDetailTable({ data, Columns }) {
  const inputStyle = {
    width: "100%",
    height: "22px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    fontSize: "10px",
  };

  const [inputValue, setInputValue] = useState();

  // Function to handle input change
  const handleInputChange = (event) => {
    setInputValue(event.target.value);
  };

  return (
    <>
      <div className="card p-0 m-0">
        <div className="card-body pb-0mb-0">
          <div className="form-row">
            <table className="table table-bordered border">
              <thead className="thead-light">
                <tr>
                  {Columns.length > 0 &&
                    Columns.map((column) => {
                      return (
                        <th
                          scope="col"
                          className="text-center align-items-center"
                        >
                          {column.title}
                        </th>
                      );
                    })}
                </tr>
              </thead>

              <tbody className="p-1 m-1">
                {data.map((dt) => {
                  return (
                    <tr className="p-1 m-1">
                      {Columns.length > 0 &&
                        Columns.map((column, i) => {
                          if (column.rowData) {
                            return (
                              <td scope="col" className="p-1 m-1 text-center">
                                {column.rowData({
                                  dt,
                                  inputValue,
                                  setInputValue,
                                  handleInputChange,
                                })}
                              </td>
                            );
                          } else {
                            return (
                              <td scope="col" className="p-1 m-1 text-center">
                                {/* <input
                                className="text-center"
                                autoComplete="off"
                                type="text"
                                style={inputStyle}
                                name="ratio"
                                id={`ratio${i}`}
                                value={dt[column.value]}
                                defaultValue={dt[column.value]}
                              /> */}
                                <div>
                                  <p>{dt[column.value]}</p>
                                </div>
                              </td>
                            );
                          }
                        })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
export default MaterialDetailTable;
