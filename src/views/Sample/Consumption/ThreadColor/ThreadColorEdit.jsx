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
      .post(`MaterialsReceive/get_thread_color_by_id/${encodeURIComponent(Id)}`)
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
          setColor(result[0].Color);
          setShadCode(result[0].ShadCode);
          setSelectedConstruction({
            label: result[0].Construction,
            value: result[0].Construction,
          });
          setSelectedFinishing({
            label: result[0].Finishing,
            value: result[0].Finishing,
          });
          setSelectedTex({
            label: result[0].Tex,
            value: result[0].Tex,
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
      // selectedBrand.value &&
      // selectedBrand.label &&
      color 
    ) {
      var DetailArray = [];
      var masterData = {};

      DetailArray.push({
        id: Id,
        supplierid: selectedSupplier.value,
        // brandid: selectedBrand.value,
        color: color,
        shadcode: shadeCode?shadeCode:'',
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
          .post("MaterialsReceive/ThreadColorCreate", JSON.stringify(master))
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
      toast.error("Please select all required fields");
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
            {/* <div className="form-group col-md-3">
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
            </div> */}
            <div
              className="form-group col-md-3"
             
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
            <div className="form-group col-md-3" style={{marginTop:"-2px"}}>
              <div className="form-row justify-content-start">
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
