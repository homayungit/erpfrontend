import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import PatternCreate from "./PatternCreateView";

function MaterialDetails({
  setFabricData,
  fabricData,
  uniqueData,
  isDisabled,
  Id,
}) {
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "25px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const globalValue = useContext(GlobalValue);

  // ********************Accessorise
  var Columns = [
    {
      title: "SF/ST Code",
      width: "140px",
      centre: true,
      field: "stcode",
    },
    {
      title: "Placement /Part",
      field: "placement_partname",
      width: "100px",
    },
    {
      title: "Fab. GridValue /ColorName",
      field: "fabgridvalue_colorname",
      width: 150,
    },
    {
      title: "DSM Code",
      field: "dsmcode",
      width: 100,
    },
    {
      title: "Fabric/Model/PDM/ Sundrise Code",
      field: "fabric_model_pdm_sundrisecode",
      width: 150,
    },
    {
      title: "Component / Description",
      field: "component_description",
      width: 150,
    },
    {
      title: "Approximate Consumption",
      field: "reqconsumption",
      width: 150,
    },
    {
      title: "UOM",
      field: "uom",
      width: 150,
    },
    {
      title: "Fabric Constr.",
      field: "fabricconstruction",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            disabled={isDisabled === true ? true : false}
            type="text"
            style={inputStyle}
            value={props.fabricconstruction}
            onChange={(e) => {
              props.fabricconstruction = e.target.value;
              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
    {
      title: "Composition",
      field: "composition",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            disabled={isDisabled === true ? true : false}
            type="text"
            style={inputStyle}
            value={props.composition}
            onChange={(e) => {
              props.composition = e.target.value;
              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
    {
      title: "Fabric Width",
      field: "fabricwidth",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            disabled={isDisabled === true ? true : false}
            type="text"
            style={inputStyle}
            value={props.fabricwidth}
            onChange={(e) => {
              props.fabricwidth = e.target.value;
              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
    {
      title: "Cutable Width",
      field: "cutablewidth",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            disabled={isDisabled === true ? true : false}
            type="text"
            style={inputStyle}
            value={props.cutablewidth}
            onChange={(e) => {
              props.cutablewidth = e.target.value;

              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
    {
      title: "Shrinkage Steam",
      field: "shrinkagesteam",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            disabled={isDisabled === true ? true : false}
            type="text"
            style={inputStyle}
            value={props.shrinkagesteam}
            onChange={(e) => {
              props.shrinkagesteam = e.target.value;

              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
    {
      title: "Shrinkage Wash",
      field: "shrinkagewash",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            disabled={isDisabled === true ? true : false}
            type="text"
            style={inputStyle}
            value={props.shrinkagewash}
            onChange={(e) => {
              props.shrinkagewash = e.target.value;

              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
    {
      title: "Check Matc. Info",
      field: "checkmatchinginformation",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            disabled={isDisabled === true ? true : false}
            type="text"
            style={inputStyle}
            value={props.checkmatchinginformation}
            onChange={(e) => {
              props.checkmatchinginformation = e.target.value;

              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
    {
      title: "Design Repetition",
      field: "designrepetition",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            disabled={isDisabled === true ? true : false}
            type="text"
            style={inputStyle}
            value={props.designrepetition}
            onChange={(e) => {
              props.designrepetition = e.target.value;

              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
    {
      title: "Size List",
      field: "sizelist",
      width: 150,
    },
  ];

  // return (
  //   <>
  //     {/* {uniqueData.length > 0
  //       ? uniqueData.map((element, idx, arr) => {
  //     return ( */}
  //     <div
  //       className="form-group col-md-12"
  //       // style={{ borderTop: "1px solid black", paddingTop: "10px" }}
  //     >
  //       {/* <h4>{element.itemcategoryname}</h4> */}
  //       <div>
  //         <Grid container spacing={1}>
  //           <Grid item xs={12}>
  //             <MaterialTable
  //               icons={tableIcons}
  //               columns={Columns}
  //               data={fabricData}
  //               // data={fabricData.filter(
  //               //   (c) => c.itemcategoryname == element.itemcategoryname
  //               // )}
  //               options={{
  //                 filtering: false,
  //                 // selection: true,
  //                 search: false,
  //                 toolbar: false,
  //                 paging: false,

  //                 headerStyle: {
  //                   position: "sticky",
  //                   top: "0",
  //                   backgroundColor: "#3c8dbc",
  //                   color: "#fff",
  //                   height: 5,
  //                   fontSize: "10px",
  //                   textAlign: "center",
  //                   padding: "3px", // Adjust padding as needed
  //                   margin: "1px", // Add margin as needed
  //                 },
  //                 cellStyle: {
  //                   position: "sticky",
  //                   color: "#000000",
  //                   fontSize: "10px",
  //                   // height: 15,
  //                   textAlign: "center",
  //                   fontWeight: "boalder",
  //                   padding: "10px", // Adjust padding as needed
  //                   margin: "5px", // Add margin as needed
  //                 },
  //                 rowStyle: {
  //                   height: 15,
  //                   padding: 2,
  //                 },

  //                 width: "600px",
  //                 maxBodyHeight: "600px",
  //                 overflowY: "inherit",
  //                 overflowX: "inherit",
  //                 actionsColumnIndex: -1,
  //                 addRowPosition: "first",
  //                 tableLayout: "fixed",
  //               }}
  //             />
  //           </Grid>
  //         </Grid>
  //       </div>
  //     </div>
  //     {/*);
  //      })
  //       : ""} */}
  //     <PatternCreate key={0} Id={Id}></PatternCreate>
  //   </>
  // );

  return (
    <>
      <div id="custominfo" role="tablist" aria-multiselectable="true">
        <div className="card">
          <div className="card-header " role="tab" id="custominfo">
            <a
              data-toggle="collapse"
              data-parent="#custominfo"
              href="#custominfoEntry"
              aria-expanded="true"
              aria-controls="custominfoEntry"
            >
              <h5 className="mb-0">
                Material Details{" "}
                <span style={{ paddingLeft: "99%" }}>
                  <i className="fas fa-angle-down rotate-icon "></i>
                </span>
              </h5>
            </a>
          </div>

          <div
            id="custominfoEntry"
            className="collapse"
            role="tabpanel"
            aria-labelledby="custominfo"
            data-parent="#custominfo"
          >
            <div className="card-body">
              {uniqueData.length > 0
                ? uniqueData.map((element, idx, arr) => {
                    return (
                      <div
                        className="form-group col-md-12"
                        // style={{ borderTop: "1px solid black", paddingTop: "10px" }}
                      >
                        <h4>{element.itemname}</h4>
                        <div>
                          <Grid container spacing={1}>
                            <Grid item xs={12}>
                              <MaterialTable
                                icons={tableIcons}
                                columns={Columns}
                                data={fabricData.filter(
                                  (c) => c.itemname == element.itemname
                                )}
                                options={{
                                  filtering: false,
                                  // selection: true,
                                  search: false,
                                  toolbar: false,
                                  paging: false,

                                  headerStyle: {
                                    position: "sticky",
                                    top: "0",
                                    backgroundColor: "#3c8dbc",
                                    color: "#fff",
                                    height: 5,
                                    fontSize: "10px",
                                    textAlign: "center",
                                    padding: "3px", // Adjust padding as needed
                                    margin: "1px", // Add margin as needed
                                  },
                                  cellStyle: {
                                    position: "sticky",
                                    color: "#000000",
                                    fontSize: "10px",
                                    // height: 15,
                                    textAlign: "center",
                                    fontWeight: "boalder",
                                    padding: "10px", // Adjust padding as needed
                                    margin: "5px", // Add margin as needed
                                  },
                                  rowStyle: {
                                    height: 15,
                                    padding: 2,
                                  },

                                  width: "600px",
                                  maxBodyHeight: "600px",
                                  overflowY: "inherit",
                                  overflowX: "inherit",
                                  actionsColumnIndex: -1,
                                  addRowPosition: "first",
                                  tableLayout: "fixed",
                                }}
                              />
                            </Grid>
                          </Grid>
                        </div>
                      </div>
                    );
                  })
                : ""}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
export default MaterialDetails;
