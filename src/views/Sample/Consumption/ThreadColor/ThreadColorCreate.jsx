import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import MaterialTable from "material-table";
import makeAnimated from "react-select/animated";
// import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";

function ThreadColorCreate() {
  const history = useHistory();

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const globalValue = useContext(GlobalValue);
  const [data, setData] = useState([]);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);

  const [supplierOption, setSupplierOption] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [color, setColor] = useState();
  const [shadeCode, setShadCode] = useState();
  const [constructionOption, setConstructionOption] = useState();
  const [selectedConstruction, setSelectedConstruction] = useState({
    label: "",
    value: "",
  });
  const [finishingOption, setFinishingOption] = useState();
  const [selectedFinishing, setSelectedFinishing] = useState({
    label: "",
    value: "",
  });
  const [texOption, setTexOption] = useState();
  const [selectedTex, setSelectedTex] = useState({
    label: "",
    value: "",
  });
  const [standardPacking, setStandardPacking] = useState();
  const [ply, setPly] = useState();
  const [ticket, setTicket] = useState();

  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "4px",
    color: "black",
    backgroundColor: "white",
  };

  useEffect(() => {
    loadSupplier();
    // getConstruction("0");
    getFinishing("0");
    getTex("0");
  }, []);

  const backToList = () => {
    history.goBack();
    reset();
  };

  const loadSupplier = () => {
    instance.post(`MaterialsReceive/get_thread_supplier`).then((res) => {
      setSupplierOption(res.data.res);
    });
  };

  const loadSupplierBrand = (value) => {
    instance
      .post(
        `MaterialsReceive/get_thread_supplier_brand/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        setBrandOption(res.data.res);
      });
  };

  const getConstruction = (value) => {
    debugger
    instance
  
      .post(
        `MaterialsReceive/get_thread_color_construction/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        var result = res.data.res;
        setConstructionOption(result);
        // selectedConstruction.label = result[0].label;
        // selectedConstruction.value = result[0].value;
        setSelectedConstruction({
          label: result[0].label,
          value: result[0].value,
        })

      });
  };

  const getFinishing = (value) => {
    instance
      .post(
        `MaterialsReceive/get_thread_color_finishing/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        setFinishingOption(res.data.res);
      });
  };

  const getTex = (value) => {
    instance
      .post(
        `MaterialsReceive/get_thread_color_tex/${encodeURIComponent(value)}`
      )
      .then((res) => {
        setTexOption(res.data.res);
      });
  };

  var columns = [
    {
      title: "Supplier",
      field: "SupplierName",
    },
    // {
    //   title: "Supplier Brand",
    //   field: "Brand",
    // },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Shade Code",
      field: "ShadCode",
    },
   
  ];

  const resetForm = () => {
    setSelectedSupplier({ label: "", value: "" });
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setColor("");
    setShadCode("");
    setConstructionOption([]);
    setSelectedConstruction({ label: "", value: "" });
    setFinishingOption([]);
    setSelectedFinishing({ label: "", value: "" });
    setTexOption([]);
    setSelectedTex({ label: "", value: "" });
    setStandardPacking("");

    setData([]);
    setIsSubmitDisable(false);
  };

  const addToList = () => {
    if (
      selectedSupplier.value &&
      // selectedBrand.value &&
    
      color 
    
    ) {
      var isExist = 0,
        vTempData = [
          {
            SupplierId: selectedSupplier.value,
            SupplierName: selectedSupplier.label,
            // BrandId: selectedBrand.value,
            // Brand: selectedBrand.label,
            Color: color,
            ShadCode: shadeCode?shadeCode:'',
          },
        ];

      setData([...data, ...vTempData]);

      setColor("");
      setShadCode("");
      setSelectedConstruction({ label: "", value: "" });
      setSelectedFinishing({ label: "", value: "" });
      setSelectedTex({ label: "", value: "" });
      setStandardPacking("");
      setPly("");
      setTicket("");

      // data.map((e) => {
      //   if (
      //     e.GmtColor == "selectedGmtColor.label" &&
      //     e.Size == "selectedSize.label "
      //   ) {
      //     isExist = 1;
      //   }
      // });

      // if (isExist == 0) {
      //   setData([...data, ...vTempData]);
      // } else {
      //   toast.error("Item already added in selected list !");
      // }
    } else {
      toast.error("Please select all required fields");
    }
  };

  const postAllData = async () => {
    var DetailArray = [];
    var masterData = {};

    data.forEach((data) => {
      DetailArray.push({
        id: 0,
        supplierid: data.SupplierId,
        // brandid: data.BrandId,
        color: data.Color,
        shadcode: data.ShadCode?data.ShadCode:'',
        active: 1,
        comments: data.remarks,
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
      });
    });

    if (DetailArray.length > 0) {
      masterData.id = 0;
      masterData.userid = globalValue.userid;
      masterData.adloginid = globalValue.adloginid;

      masterData.detailsData = DetailArray;

      const master = { ...masterData, ...globalValue };

      await instance
        .post("MaterialsReceive/ThreadColorCreate", JSON.stringify(master))
        .then((res) => {
          if (parseInt(res.data.res) > 0) {
            setTimeout(function () {
              resetForm();
              backToList();
            }, 1200);
            toast.success(`Successfully Saved`);
          } else {
            toast.error(`Data not saved!!!`);
            setIsSubmitDisable(false);
          }
        });
    } else {
      toast.error(`Details data not found!!!`);
      setIsSubmitDisable(false);
    }
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;
    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    resolve();
  };

  return (
    <div>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Supplier Name:
                  </label>
                </div>
                <div className="col-lg-8">
                  <Controller
                    render={({ onChange, value }) => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={supplierOption}
                        onChange={(e) => {
                          onChange(e.label);
                          setBrandOption([]);
                          setSelectedBrand({ label: "", value: "" });
                          setSelectedSupplier({
                            label: e.label,
                            value: e.value,
                          });

                          loadSupplierBrand(e.value);
                        }}
                        value={{
                          value: selectedSupplier.value,
                          label: selectedSupplier.label,
                        }}
                      />
                    )}
                    name="buyer"
                    control={control}
                  />
                </div>
              </div>
            </div>
            {/* <div className="form-group col-md-3">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label required">
                    Supplier Brand:
                  </label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="season"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={brandOption}
                          onChange={(e) => {
                            onChange(e.label);
                            getConstruction(e.value);
                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
                        />
                      )}
                    />
                  </div>
                </div>
              </div>
            </div> */}
            <div
              className="form-group col-md-3"
              // style={{
              //   backgroundColor: "#FADA7A",
              //   paddingTop: "8px",
              //   borderRadius: "4px",
              // }}
            >
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Thread Color:
                  </label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="color"
                    value={color}
                    onChange={(e) => {
                      setColor(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Shade Code:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="shadeCode"
                    value={shadeCode}
                    onChange={(e) => {
                      setShadCode(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            
            <div className="form-group col-md-3 d-flex justify-content-start">
              <div className="row">
                <div className="col-lg-12">
                  <button
                    style={{
                      borderRadius: "5px",
                    }}
                    type="button"
                    className="btn btn-info"
                    onClick={addToList}
                  >
                    <i className="fa fa-plus"> </i> Add to list
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{
                      borderRadius: "4px",
                    }}
                  >
                    <i className="fa fa-repeat "> </i> Reset
                  </button>
                  <button
                    type="button"
                    className="btn btn-info"
                    onClick={backToList}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-arrow-left"> </i> Back
                  </button>
                </div>
              </div>
            </div>
          </div>
   
       
          <MaterialTable
            columns={columns}
            title="THREAD COLOR DETAILS"
            icons={tableIcons}
            data={data}
            style={{
              boxShadow: "none",
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
              overflow: "hidden",
            }}
            options={{
              selection: false,
              filtering: false,
              paging: false,
              headerStyle: {
                position: "sticky",
                top: "0",
                backgroundColor: "#3c8dbc",
                fontSize: "11px",
                textTransform: "uppercase",
              },
              rowStyle: {
                transition: "all 300000ms ease 0s",
                backgroundColor: "white",
                color: "black",
                opacity: "6.2 !important",
              },
              maxBodyHeight: 500,
              actionsColumnIndex: -0,
              addRowPosition: "last",
            }}
            editable={{
              onRowDelete: (deleteData) =>
                new Promise((resolve, reject) => {
                  setTimeout(() => {
                    handleRowDelete(deleteData, resolve);
                    resolve();
                    toast.success(`Deleted`);
                  }, 700);
                }),
            }}
          />
          <div className="form-row">
            <div className="form-group col-md-12">
              <div className="form-row justify-content-end">
                <div className="pull-right">
                  <button
                    style={{ borderRadius: "4px" }}
                    className="btn btn-primary"
                    onClick={() => {
                      setIsSubmitDisable(true);
                      postAllData();
                    }}
                    disabled={isSubmitDisable}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i> Submit
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default ThreadColorCreate;
