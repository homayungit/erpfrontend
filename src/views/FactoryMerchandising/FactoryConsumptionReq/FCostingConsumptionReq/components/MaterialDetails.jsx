import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,
  RoundValueFn,
  BulkDataToStringFnLabel,
} from "src/CommonFunction";
import AppBar from "@material-ui/core/AppBar";
import Tabs from "@material-ui/core/Tabs";
import Tab from "@material-ui/core/Tab";
import TabPanel from "src/reusable/TabPanel";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import { useParams } from "react-router-dom/cjs/react-router-dom.min";
import tableIcons from "src/views/table_mui/TableMui";
import MaterialDetailTable from "./MaterialDetailTable";
import { forEach } from "lodash";

function MaterialDetails({
  setFabricData,
  setSelectedFabricData,
  SelectedFabricData,
  fabricData,
  uniqueData,
  isDisabled,
}) {
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "40px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };
  const Id = 1;
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const [checkMatchingOption, setCheckMatchingOption] = useState([
    { label: "Yes", value: "Yes" },
    { label: "No", value: "No" },
  ]);
  const [selectedCheckMatching, setSelectedCheckMatching] = useState({
    label: "",
    value: "",
  });

  const [designRepetitionOption, setDesignRepetitionOption] = useState([
    { label: "Yes", value: "Yes" },
    { label: "No", value: "No" },
  ]);
  const [selectedDesignRepetition, setSelectedDesignRepetition] = useState({
    label: "",
    value: "",
  });

  const globalValue = useContext(GlobalValue);
  const [selectedData, setSelectedData] =  useState([])

  const handleSelectChange = (row) => {
    debugger
    var res = []
    if(isDisabled == true){

    }else{
      fabricData.forEach((e)=>{
        if(e.tableData.checked==true){
          res.push(e)
        }
      })

      setSelectedData(res);
      console.log(res)
      setSelectedFabricData([...res]);

      // setSelectedData(()=>row);
      // console.log(selectedData)
      // setSelectedFabricData([...selectedData]);

      // setSelectedData((selectedData)=>[...selectedData,...row])
      // setSelectedFabricData([...selectedData,...row]);
   
    }
   
  };

  // ********************Accessorise
  var Columns = [
    // {
    //   title: "Item Status",
    //   cellStyle: {
    //     minWidth: 130,
    //   },
    //   headerStyle: {
    //     minWidth: 130,
    //   },
    //   width: "160px",
    //   render: (props, olddata) => {
    //     return (
    //       <Controller
    //         render={() => (
    //           <Select
    //             styles={{
    //               menu: (provided) => ({
    //                 ...provided,
    //                 zIndex: 9999,
    //               }),
    //             }}
    //             options={materialStatusData}
    //             onChange={(e) => {
    //               props.itemstatus = e.label;
    //               props.itemstatusid = e.value;
    //               setFabricData((fabricData) => [...fabricData]);
    //             }}
    //             value={{
    //               value: props.itemstatusid,
    //               label: props.itemstatus,
    //             }}
    //             isDisabled={props.available > 0}
    //           />
    //         )}
    //         name="buyerid"
    //         control={control}
    //         ref={register({ required: true })}
    //       />
    //     );
    //   },
    // },

    // {
    //   title: "Available Stock",
    //   width: "140px",
    //   centre: true,
    //   field: "available",
    // },
    {
      title: "SF/ST Code",
      width: "140px",
      centre: true,
      field: "stcode",
    },
    {
      title: "Items Category",
      width: "140px",
      centre: true,
      field: "itemcategoryname",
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

    // {
    //   title: "Qty",
    //   field: "Qty",
    //   width: 150,
    // },

    {
      title: "Approximate Consumption",
      field: "reqconsumption",
      width: 150,
      // render: (props, olddata) => {
      //   return (
      //     <input
      //       type="number"
      //       style={inputStyle}
      //       value={props.reqconsumption}
      //       min="0"
      //       step="1"
      //       onChange={(e) => {
      //         props.reqconsumption = parseFloat(
      //           e.target.value == "" ? null : e.target.value
      //         );
      //         props.reqqty =
      //           parseFloat(e.target.value == "" ? 0 : e.target.value) *
      //           parseFloat(props.Qty);

      //         setFabricData((fabricData) => [...fabricData]);
      //       }}
      //     />
      //   );
      // },
    },

    // {
    //   title: "Required Qty",
    //   field: "reqqty",
    //   width: 150,
    //   render: (props, olddata) => {
    //     return (
    //       <div>
    //         {
    //           (props.reqqty = (
    //             parseFloat(props.reqconsumption) * parseFloat(props.Qty)
    //           ).toFixed(3))
    //         }
    //       </div>
    //     );
    //   },
    // },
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
      title: "Process Shrinkage / CSV %",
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
      title: "Wash Shrinkage Warp",
      field: "shrinkagewashwarp",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            disabled={isDisabled === true ? true : false}
            type="text"
            style={inputStyle}
            value={props.shrinkagewashwarp}
            onChange={(e) => {
              props.shrinkagewashwarp = e.target.value;

              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
    {
      title: "Wash Shrinkage Weft",
      field: "shrinkagewashweft",
      width: 100,
      render: (props, olddata) => {
        return (
          <input
            disabled={isDisabled === true ? true : false}
            type="text"
            style={inputStyle}
            value={props.shrinkagewashweft}
            onChange={(e) => {
              props.shrinkagewashweft = e.target.value;

              setFabricData((fabricData) => [...fabricData]);
            }}
          />
        );
      },
    },
    {
      title: "Check Matching Information",
      field: "checkmatchinginformation",
      width: 150,

      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="styleId"
            styles={{
              menu: (provided) => ({
                ...provided,
                zIndex: 999999,
                backgroundColor: "white",
                color: "black",
              }),
            }}
            render={({ onChange, value, label, name, ref }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 999999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                // getOptionLabel={(e) => e.label}
                // getOptionValue={(e) => e.value}
                options={checkMatchingOption}
                onChange={(val) => {
                  debugger;
                  onChange(
                    (val.value, val.label),
                    setSelectedCheckMatching({
                      label: val.label,
                      value: val.label,
                    }),
                    (props.checkmatchinginformation = val.label),
                    setFabricData(() => [...fabricData])
                  );
                }}
                value={{
                  label: props.checkmatchinginformation,
                  value: props.checkmatchinginformation,
                }}

                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },

    {
      title: "Design Repetition Information",
      field: "designrepetition",
      width: 150,
      render: (props, olddata) => {
        return (
          <Controller
            control={control}
            name="styleId"
            render={({ onChange, value, label, name, ref }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 999999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                options={designRepetitionOption ? designRepetitionOption : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedDesignRepetition({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.designrepetition = val.label)
                  )
                }
                value={{
                  label: props.designrepetition,
                  value: selectedDesignRepetition.value,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    // {
    //   title: "Design Repetition",
    //   field: "designrepetition",
    //   width: 100,
    //   render: (props, olddata) => {
    //     return (
    //       <input
    //         disabled={isDisabled === true ? true : false}
    //         type="text"
    //         style={inputStyle}
    //         value={props.designrepetition}
    //         onChange={(e) => {
    //           props.designrepetition = e.target.value;

    //           setFabricData((fabricData) => [...fabricData]);
    //         }}
    //       />
    //     );
    //   },
    // },
    // {
    //   title: "Size List",
    //   field: "sizelist",
    //   width: 150,
    // },
  ];

  var Columns1 = [
    {
      title: "Id",
      value: "id",
      // rowData: (row) => {
      //   debugger;
      //   return (
      //     <input
      //       className="text-center"
      //       autoComplete="off"
      //       type="text"
      //       style={inputStyle}
      //       name="ratio"
      //       // id={`ratio${i}`}
      //       onChange={(e) => {
      //         row.dt.id = e.target.value;
      //         setFabricData((fabricData) => [...fabricData]);
      //       }}
      //       value={"New Value"}
      //       defaultValue={"New Value"}
      //     />
      //   );
      // },
    },
    { title: "ST/SF Code", value: "stcode" },
    { title: "Placement Part", value: "placement_partname" },
    { title: "Fab. GridValue / Color Name", value: "fabgridvalue_colorname" },
    { title: "DSM Code", value: "dsmcode" },
    {
      title: "Fabric/Model/PDM/Sundrise Code",
      value: "fabric_model_pdm_sundrisecode",
    },
    { title: "Component/Description", value: "component_description" },
    { title: "Qty", value: "Qty" },
    { title: "Approximate Consumption", value: "reqconsumption" },
    { title: "Required Qty", value: "reqqty" },
    { title: "UOM", value: "uom" },
    { title: "Fabric Constr.", value: "fabricconstruction" },
    { title: "Composition", value: "composition" },
    { title: "Fabric Width", value: "fabricwidth" },
    { title: "Cutable Width", value: "cutablewidth" },
    { title: "Process Shrinkage / CSV %", value: "shrinkagesteam" },
    { title: "Wash Shrinkage Warp", value: "shrinkagewash" },
    { title: "Wash Shrinkage  Weft", value: "shrinkagewash" },

    { title: "Check Matc. Info", value: "checkmatchinginformation" },
    { title: "Design Repetition", value: "designrepetition" },
    // { title: "Size List", value: "sizelist" },
  ];
  return (
    <>
      {/* {uniqueData.length > 0
        ? uniqueData.map((element, idx, arr) => {
            return (
              <div
                className="form-group col-md-12"
                style={{ borderTop: "1px solid black", paddingTop: "10px" }}
              >
                <h4>{element.itemcategoryname}</h4>
                <div>
                  <MaterialDetailTable
                    data={fabricData.filter(
                      (c) => c.itemcategoryname == element.itemcategoryname
                    )}
                    Columns={Columns1}
                  />
                </div>
              </div>
            );
          })
        : ""} */}
      {uniqueData.length > 0
        ? uniqueData.map((element, idx, arr) => {
            return (
              <div
                className="form-group col-md-12"
                style={{ borderTop: "1px solid black", paddingTop: "10px" }}
              >
                <h4>{element.itemname}</h4>
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        onSelectionChange={handleSelectChange}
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

                            fontSize: "11px",
                            textAlign: "center",
                          },
                          cellStyle: {
                            position: "sticky",
                            color: "#000000",
                            height: "100%",
                            textAlign: "center",
                            fontWeight: "boalder",
                          },
                          rowStyle: {
                            height: "100%",
                            padding: 2,
                          },

                          // width: "600px",
                          maxBodyHeight: "600px",
                          overflowY: "inherit",
                          overflowX: "inherit",
                          actionsColumnIndex: -1,
                          addRowPosition: "first",
                          selection: true,
                        }}
                      />
                    </Grid>
                  </Grid>
                </div>
              </div>
            );
          })
        : ""}
    </>
  );
}
export default MaterialDetails;
