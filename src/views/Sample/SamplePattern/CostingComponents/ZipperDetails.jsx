import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import PatternCreate from "./PatternCreate";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import makeAnimated from "react-select/animated";

function ZipperDetails({
  setFabricData,
  fabricData
}) {
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };
  const animatedComponents = makeAnimated();
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const globalValue = useContext(GlobalValue);
  const [itemUOMData, setItemUOMData] = useState([]);
  const [selectedItemUOM, setSelectedItemUOM] = useState({
    label: "",
    value: 0,
  });


  useEffect(() => {
 
    initialLoadOptions();
   
  }, []);

  const postAllData = async () => {
    debugger


        var masterData = {};
        masterData.id = 0; 
        masterData.fabricdata = fabricData;
        const master = { ...masterData, ...globalValue };

        await instance
          .post(
            "MerchantConsumption/AddUpdateZipperDetails",
            JSON.stringify(master)
          )
          .then((res) => {
           
            
            toast.success("Successfully Saved");
           
          });

  };



  const initialLoadOptions = () => {

    instance
      .post("Common/GetDropDownItemUOM")
      .then((res) => {
        var result = res.data.res;
        // var measurement = result.filter(element => {
        //   return element.label == 'INCH' || element.label == 'CM';
        // });
        // console.log(measurement);
        setItemUOMData(result)
      });

  };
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
        title: "Zipper Length",
     
        width: 90,
        render: (props, olddata) => {
          return (
            <input
             
              type="number"
               style={inputStyle}
              value={props.zipperlength}
              onChange={(e) => {
                props.zipperlength = e.target.value;
                setFabricData((fabricData) => [...fabricData]);
              }}
            />
          );
        },
      },

      {
        title: "Zipper UOM",
      
        width: 90,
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
                      zIndex: 9999,
                      backgroundColor: "white",
                      color: "black",
                    }),
                  }}
        
                  options={itemUOMData}
                  onChange={(val) => {
                    debugger;
                    onChange(
                       (val.value, val.label),
                
                      props.zipperuomid = val.value,
                      props.zipperuom = val.label,
                      setFabricData(() => [...fabricData])
                    );
                  }}
                  value={{
                    label:  props.zipperuom,
                    value:  props.zipperuomid,
                  }}
                />
              )}
              rules={{ required: "Please Select" }}
            />
          );
        },
      },
  
    {
      title: "Fabric Constr.",
      field: "fabricconstruction",
      width: 100,
    
    },
    {
      title: "Composition",
      field: "composition",
      width: 100,
  
    },
    {
      title: "Fabric Width",
      field: "fabricwidth",
      width: 100,
   
    },
    {
      title: "Cutable Width",
      field: "cutablewidth",
      width: 100,

    },
    {
      title: "Shrinkage Steam",
      field: "shrinkagesteam",
      width: 100,

    },
    {
      title: "Shrinkage Wash",
      field: "shrinkagewash",
      width: 100,
 
    },
    {
      title: "Check Matc. Info",
      field: "checkmatchinginformation",
      width: 100,
      
    },
    {
      title: "Design Repetition",
      field: "designrepetition",
      width: 100,
     
    },
    {
      title: "Size List",
      field: "sizelist",
      width: 150,
    },
  ];

  return (
    <>
      {/* {uniqueData.length > 0
        ? uniqueData.map((element, idx, arr) => {
            return ( */}
              <div
                className="form-group col-md-12"
                // style={{ borderTop: "1px solid black", paddingTop: "10px" }}
              >
                <h4>{"Zipper"}</h4>
                <div>
                  <Grid container spacing={1}>
                    <Grid item xs={12}>
                      <MaterialTable
                        icons={tableIcons}
                        columns={Columns}
                        data={fabricData}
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
                            padding: "3px", 
                            margin: "1px", 
                          },
                          cellStyle: {
                           // position: "sticky",
                          //  color: "#000000",
                            fontSize: "10px",
                            textAlign: "center",
                            fontWeight: "boalder",
                            padding: "10px", 
                            margin: "5px", 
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
   
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                       onClick={postAllData}
                    //   disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
        
            {/* );
           })
         : ""} */}
    
    </>
  );
}
export default ZipperDetails;
