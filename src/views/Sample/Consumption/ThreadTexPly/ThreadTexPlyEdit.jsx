import React, { useState, useEffect, useCallback, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
// import MaterialTable from "material-table";
import * as Yup from "yup";
// import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import jwt_decode from "jwt-decode";

function ThreadColorEdit() {
  const history = useHistory();

  const schema = Yup.object().shape({
    id: Yup.string(),
    fromdate: Yup.string().required("Please Select"),
    closedate: Yup.string().required("Please Select"),
    holiDayTypeid: Yup.object().shape({
      value: Yup.string().required("Please Select"),
    }),
    dayid: Yup.object().shape({
      label: Yup.string(),
    }),

    isproductionday: Yup.bool(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);
  var userId = decoded.userid;
  const { Id } = useParams();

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
    GetMasterByID();
    getConstruction("0");
    getFinishing("0");
    getTex("0");
  }, []);

  const backToList = () => {
    history.goBack();
    reset();
  };

  const getConstruction = (value) => {
    instance
      .post(
        `MaterialsReceive/get_thread_color_construction/${encodeURIComponent(
          value
        )}`
      )
      .then((res) => {
        setConstructionOption(res.data.res);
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

  const GetMasterByID = async () => {
    instance
      .post(`MaterialsReceive/get_thread_tex_ply_by_id/${encodeURIComponent(Id)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result !== null) {
          setSelectedSupplier({
            label: result[0].SupplierName,
            value: result[0].SupplierId,
          });
          setSelectedBrand({
            label: result[0].BrandName,
            value: result[0].brandId,
          });
          
          setSelectedTex({
            label: result[0].Tex,
            value: result[0].Id,
          });
          setStandardPacking(result[0].StandardPacking);
          setPly(result[0].Ply);
          setTicket(result[0].Ticket);
        }
      });
  };

  const postAllData = async () => {
    if (
      selectedSupplier.value &&
      selectedBrand.value &&
      (selectedTex.label || ply) &&
      parseFloat(standardPacking ? standardPacking : "0").toFixed(3) >
        "0"
    ) {
      var DetailArray = [];
      var masterData = {};

      DetailArray.push({
        id: Id,
        supplierid: selectedSupplier.value,
        brandid: selectedBrand.value,
        tex: selectedTex.label,
        standardpacking: parseFloat(standardPacking).toFixed(3),
        count_ply: ply,
        ticket: ticket,
        active: 1,
        comments: "",
        userid: globalValue.userid,
        adloginid: globalValue.adloginid,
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
                backToList();
              }, 1200);
              toast.success(`SuccessFully Updated`);
            } else {
              toast.error(`Data not updated!!!`);
              setIsSubmitDisable(false);
            }
          });
      } else {
        toast.error(`Details data not found!!!`);
        setIsSubmitDisable(false);
      }
    } else {
      toast.error("Please select all required fields (Tex or Ply/Count is required)");
      setIsSubmitDisable(false);
    }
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
                  <label className="control-label">Supplier Name:</label>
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
                        }}
                        value={{
                          value: selectedSupplier.value,
                          label: selectedSupplier.label,
                        }}
                        isDisabled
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
                  <label className="col-md-4 control-label">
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

                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
                          isDisabled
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
                              getTex('0');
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
                            // type="number"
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
                    Standard Packing (Meter):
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
              <div className="form-row">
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
        </div>
      </div>
    </div>
  );
}
export default ThreadColorEdit;
