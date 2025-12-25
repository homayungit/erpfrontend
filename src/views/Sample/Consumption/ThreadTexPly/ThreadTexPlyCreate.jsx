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
    {
      title: "Supplier Brand",
      field: "Brand",
    },
  
    {
      title: "Tex",
      field: "Tex",
    },
    {
      title: "Ply",
      field: "Ply",
    },
    {
      title: "Ticket",
      field: "Ticket",
    },
    {
      title: "Standard Packing/Cone (Meter)",
      field: "StandardPacking",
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
      selectedBrand.value &&
      (selectedTex.label || ply)  &&
      parseFloat(standardPacking ? standardPacking : "0").toFixed(3) > "0"
    ) {
      var isExist = 0,
        vTempData = [
          {
            SupplierId: selectedSupplier.value,
            SupplierName: selectedSupplier.label,
            BrandId: selectedBrand.value,
            Brand: selectedBrand.label,
            Tex: selectedTex.label?selectedTex.label:'',
            StandardPacking: parseFloat(standardPacking).toFixed(3),
            Ply: ply?ply:'',
            Ticket: ticket?ticket:0,
          },
        ];

      setData([...data, ...vTempData]);


      setSelectedConstruction({ label: "", value: "" });
      setSelectedTex({ label: "", value: "" });
      setStandardPacking("");
      setPly("");
      setTicket("");

    } else {
      toast.error("Please select all required fields (Tex or Count/Ply is required)");
    }
  };

  const postAllData = async () => {
    var DetailArray = [];
    var masterData = {};

    data.forEach((data) => {
      DetailArray.push({
        id: 0,
        supplierid: data.SupplierId,
        brandid: data.BrandId,
        tex: data.Tex?data.Tex:'',
        standardpacking: parseFloat(data.StandardPacking).toFixed(3),
        count_ply: data.Ply?data.Ply:'',
        ticket: data.Ticket?data.Ticket:0,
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
        .post("MaterialsReceive/Smp_ThreadSupplierTex_PlyCreate", JSON.stringify(master))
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
            <div className="form-group col-md-3">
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
            </div>
           
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Tex:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    control={control}
                    name="nameoftoid"
                    defaultValue={{
                      value: selectedTex.value ? selectedTex.value : "",
                      label: selectedTex.label ? selectedTex.label : "",
                    }}
                    render={({ onChange, value, label, name, ref }) => (
                      <Autocomplete
                        // readOnly={isReadOnly}
                        id={"combo-box-demo"}
                        freeSolo
                        autoComplete
                        includeInputInList
                        value={{
                          value: selectedTex.value ? selectedTex.value : "",
                          label: selectedTex.label ? selectedTex.label : "",
                        }}
                        options={texOption || []}
                        getOptionLabel={(option) =>
                          option
                            ? option.label === undefined
                              ? ""
                              : option.label
                            : ""
                        }
                        onChange={(e, value) => {
                          if (e) {
                            e.preventDefault();
                            var dddd =
                              e.target.value === 0
                                ? e.target.innerText
                                : e.target.value;

                            setSelectedTex({
                              label: dddd,
                              value: dddd,
                            });
                          }
                        }}
                        onInputChange={(e, value) => {
                          if (e) {
                          
                            if (value !== "") {
                              getTex(value);
                              var dddd =
                                e.target.value === 0
                                  ? e.target.innerText
                                  : e.target.value;
                              setSelectedTex({
                                label: dddd,
                                value: dddd,
                              });
                            }else{
                              getTex("0");
                            }
                          }
                        }}
                        style={{
                          // width: auto,
                          background: "white",
                          color: "black",
                          // fontWeight: 300,
                        }}
                        renderInput={(params) => (
                          <TextField
                              type="number"
                            {...params}
                            inputProps={{
                              ...params.inputProps,
                              style: { fontSize: 14 },
                            }}
                            variant="standard"
                          />
                        )}
                      />
                    )}
                    rules={{ required: "Please Select" }}
                    ref={register}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Count/Ply:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="text"
                    style={inputStyle}
                    name="ply"
                    value={ply}
                    onChange={(e) => {
                      setPly(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
           
          </div>
          <div className="form-row">
           
           
           
          </div>
          <div className="form-row">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Ticket:</label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="number"
                    style={inputStyle}
                    name="ticket"
                    value={ticket}
                    onChange={(e) => {
                      setTicket(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label required">
                    Standard Packing/Cone (Meter):
                  </label>
                </div>
                <div className="col-md-8 pb-0">
                  <input
                    type="number"
                    style={inputStyle}
                    name="standardPacking"
                    value={standardPacking}
                    step="0.001"
                    onChange={(e) => {
                      setStandardPacking(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-6 pull-left" style={{marginTop:"-2px"}}>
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
            title="THREAD CONSUMPTION DETAILS"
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
