import React, { useState, useEffect } from "react";
// require("../font.css");

function MaterialStatusTable({ tableData }) {
  const [data, setData] = useState([]);
  var dt;
  debugger;
  // console.log(tableData[0][8641926][0].jobtitle);
  if (tableData.length > 0) {
    var key = Object.keys(tableData[0])[0];
  }

  const thStyle = {
    fontFamily: "Poppins, sans-serif !important",
    fontWeight: "bold",
    fontSize: "14px",
    fontWeight: "700",
  };

  const tdStyle = {
    fontFamily: "Poppins, sans-serif !important",
    fontSize: "12px",
    color: "black",
    backgroundColor: "#fafafa",
    fontWeight: "500",
  };

  return (
    <>
      <div>
        <head>
          <link
            href="https://fonts.googleapis.com/css2?family=Poppins:ital,wght@0,100;0,200;0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,100;1,200;1,300;1,400;1,500;1,600;1,700;1,800;1,900&display=swap"
            rel="stylesheet"
          />
        </head>

        <div
          className="card p-0 m-0"
          style={{
            fontFamily: "Poppins, sans-serif !important",
            fontWeight: "700",
          }}
        >
          <div className="card-body pb-0mb-0">
            <div className="form-row">
              {tableData?.length > 0 && (
                <table className="table table-bordered border" id="dynamicTable">
                  <thead className="thead-light">
                    <tr>
                      <th
                        scope="col"
                        className="text-center align-items-center"
                        style={thStyle}
                      >
                        Job Title: {tableData[0][key][0].jobtitle}
                      </th>
                      <th
                        scope="col"
                        className="text-center align-items-center"
                        style={thStyle}
                      >
                        Buyer: {tableData[0][key][0].buyername}
                      </th>
                      <th
                        scope="col"
                        className="text-center align-items-center"
                        style={thStyle}
                      >
                        Season: {tableData[0][key][0].seasonname}
                      </th>
                      <th
                        scope="col"
                        className="text-center align-items-center"
                        style={thStyle}
                      >
                        Style: {tableData[0][key][0].stylename}
                      </th>
                    </tr>
                  </thead>
                </table>
              )}
            </div>
            <div className="form-row">
              {tableData?.length > 0 &&
                Object.keys(tableData[0]).map((color) => {
                  debugger;

                  return (
                    <>
                      <h4>{color}</h4>
                      <table
                        className="table table-bordered border"
                        id="dynamicTable"
                      >
                        <thead className="thead-light">
                          <tr>
                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Item Group
                            </th>
                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              SL
                            </th>
                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              PDM/Item Code
                            </th>

                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Item Name
                            </th>

                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Item Color
                            </th>
                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Item Size
                            </th>
                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Gmt Size
                            </th>
                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              UOM
                            </th>

                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Consumption
                            </th>

                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Required Qty
                            </th>

                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Received Qty
                            </th>

                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Issue Qty
                            </th>

                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Issue Balance
                            </th>

                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              Assume Gmt
                            </th>
                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              ETD
                            </th>
                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              ETA
                            </th>
                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              ATD
                            </th>
                            <th
                              scope="col"
                              className="text-center align-items-center"
                              style={thStyle}
                            >
                              ATA
                            </th>
                          </tr>
                        </thead>

                        {/* {(dt = tableData[0][color].reduce((acc, obj) => {
                        const item = obj.itemgroup;
                        if (!acc[item]) {
                          acc[item] = [];
                        }
                        acc[item].push(obj);
                        return acc;
                      }, {}))(
                        //   } */}

                        {
                          // console.log(dt),
                          // tableData[0][color].map((obj, i) => {
                          tableData[0][color].map((obj, i) => {
                            debugger;
                            return (
                              <tbody className="p-1 m-1">
                                <tr className="p-1 m-1">
                                  <td
                                    scope="row"
                                    className="p-1 m-1 text-center align-items-center"
                                    style={tdStyle}
                                    //   style={{
                                    //     fontSize: "12px",
                                    //     color: "black",
                                    //     backgroundColor: "#fafafa",
                                    //   }}
                                  >
                                    {obj.itemgroup}
                                  </td>
                                  <td
                                    scope="row"
                                    className="p-1 m-1 text-center align-items-center"
                                    style={tdStyle}
                                  >
                                    {i + 1}
                                  </td>

                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.itemcode}
                                  </td>

                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.itemname}
                                  </td>

                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.itemcolor}
                                  </td>
                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.itemsize}
                                  </td>
                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.size}
                                  </td>
                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.uom}
                                  </td>

                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.consignment}
                                  </td>

                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.requiredqty}
                                  </td>

                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.receivedqty}
                                  </td>

                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.issueUnit}
                                  </td>

                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.issueBalance}
                                  </td>

                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.balanceUnit}
                                  </td>
                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.etd}
                                  </td>
                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.eta}
                                  </td>
                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.atd}
                                  </td>
                                  <td
                                    scope="col"
                                    className="p-1 m-1 text-center"
                                    style={tdStyle}
                                  >
                                    {obj.ata}
                                  </td>
                                </tr>
                              </tbody>
                            );
                          })
                        }
                      </table>
                    </>
                  );
                })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default MaterialStatusTable;
