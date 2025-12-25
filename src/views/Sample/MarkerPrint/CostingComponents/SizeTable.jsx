import React, { useState, useEffect, useContext } from "react";

function SizeTable({ setSizeData, sizeData, minimumOrderQty, isDisabled }) {
  const inputStyle = {
    width: "100%",
    height: "22px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
    fontSize: "10px",
    fontWeight: "bold",
  };

  const sumOfRatio = () => {
    return sizeData.reduce((accumulator, currentValue) => {
      return accumulator + parseInt(currentValue.ratio);
    }, 0);
  };
  return (
    <>
      <div className="card p-0 m-0">
        <div className="card-body pb-0mb-0">
          <div className="form-row">
            {sizeData.length > 0 && (
              <table className="table table-bordered border">
                <thead className="thead  table-primary">
                  <tr>
                    <th scope="col" className="text-center align-items-center">
                      Is Base
                    </th>
                    {sizeData?.map((size, i) => {
                      return (
                        <th
                          scope="col"
                          className="text-center align-items-center"
                        >
                          <div className="d-flex justify-content-around">
                            <span className="d-flex justify-content-around align-items-center">
                              <input
                                disabled={isDisabled === true ? true : false}
                                className="ml-2"
                                type="checkbox"
                                id={`isBaseSize${i}`}
                                name="isBaseSize"
                                value="isBaseSize"
                                checked={size.isBaseSize === 0 ? false : true}
                                onChange={(e) => {
                                  debugger;
                                  if (e.target.checked) {
                                    sizeData.map((sz) => {
                                      sz.isBaseSize = 0;
                                    });
                                    sizeData[i].isBaseSize = 1;
                                    setSizeData((sizeData) => [...sizeData]);
                                  }
                                }}
                              />
                            </span>
                            {/* <span>{size.SizeName} </span> */}
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <thead className="thead-light">
                  <tr>
                    <th scope="col" className="text-center align-items-center">
                      Size
                    </th>
                    {sizeData?.map((size, i) => {
                      return (
                        <th
                          scope="col"
                          className="text-center align-items-center"
                        >
                          <div
                            className="d-flex justify-content-around"
                            style={{
                              fontWeight: "bold",
                            }}
                          >
                            <span style={{ fontWeight: "bold" }}>
                              {size.SizeName}{" "}
                            </span>
                          </div>
                        </th>
                      );
                    })}
                  </tr>
                </thead>
                <tbody className="p-1 m-1">
                  <tr className="p-1 m-1">
                    <th
                      scope="row"
                      className="p-1 m-1 text-center align-items-center"
                    >
                      Ratio
                    </th>
                    {sizeData?.map((size, i) => {
                      return (
                        <td scope="col" className="p-1 m-1 text-center">
                          <input
                            disabled={isDisabled === true ? true : false}
                            className="text-center"
                            autoComplete="off"
                            type="number"
                            style={inputStyle}
                            name="ratio"
                            id={`ratio${i}`}
                            // value={size.ratio || ""}
                            defaultValue={size.ratio || ""}
                            onChange={(e) => {
                              debugger;
                              let value = e.target.value;
                              if (
                                value === "" ||
                                value === NaN ||
                                value === null
                              ) {
                                sizeData[i].ratio = 0;
                              } else {
                                sizeData[i].ratio = parseInt(e.target.value);
                                sizeData[i].Qty = Math.ceil(
                                  (minimumOrderQty * parseInt(e.target.value)) /
                                    sumOfRatio()
                                );
                              }
                              setSizeData((sizeData) => [...sizeData]);
                            }}
                          />
                        </td>
                      );
                    })}
                  </tr>
                  <tr className="table-info">
                    <th
                      scope="row"
                      className="p-1 m-1 text-center  align-items-center"
                    >
                      Qty
                    </th>
                    {sizeData?.map((size, i) => {
                      return (
                        <td scope="col" className="p-1 m-1 text-center">
                          <input
                            disabled
                            className="text-center"
                            autoComplete="off"
                            type="number"
                            style={inputStyle}
                            name="orderQty"
                            id={`orderQty${i}`}
                            // value={size.Qty}
                            value={
                              (size.Qty = Math.ceil(
                                (minimumOrderQty * parseInt(size.ratio)) /
                                  sumOfRatio()
                              ))
                            }
                            defaultValue={
                              (size.Qty = Math.ceil(
                                (minimumOrderQty * parseInt(size.ratio)) /
                                  sumOfRatio()
                              ))
                            }
                            onChange={(e) => {
                              sizeData[i].Qty = parseInt(e.target.value);
                              setSizeData((sizeData) => [...sizeData]);
                            }}
                          />
                        </td>
                      );
                    })}
                  </tr>
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
export default SizeTable;
