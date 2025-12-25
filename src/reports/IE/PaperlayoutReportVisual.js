import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import instance from "src/axios/axiosHeader";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { TextField } from "@material-ui/core";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import { toast } from "react-toastify";
import ReportBaseURL from "src/axios/ReportUrl";

function PaperlayoutReportVisual() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });
  const [selectedSize, setSelectedSize] = useState({
    label: "",
    value: "",
  });
  const [selectedTotalWS, setSelectedTotalWS] = useState({
    label: "",
    value: "",
  });
  const [buyerOption, setBuyerOption] = useState();
  const [styleValue, setStyleValue] = useState(null);
  const [itemValue, setItemValue] = useState(null);
  const [sizeValue, setSizeValue] = useState(null);
  const [totalWSValue, setTotalWSValue] = useState(null);
  const [wsnData, setWSNData] = useState([]);
  const [isShow, setIsShow] = useState(false);
  const [masterBulletinId, setMasterBulletinId] = useState(0);
  const [buttonName, setButtonName] = useState("View");
  const [totalWSN, setTotalWSN] = useState(0);
  const [paperMasterId, setPaperMasterId] = useState();
  const [selectedOperation, setSelectedOperation] = useState({
    label: "",
    value: "",
  });
  const [operationValue, setOperationValue] = useState(null);
  const [seasonOption, setSeasonOption] = useState();
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });

  const inputStyle2 = {
    width: "50%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  const inputStyle3 = {
    width: "200px",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.30rem",
  };

  const handleChangeBuyer = (value) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setWSNData([]);

    setIsShow(false);

    var buyerId = selectedBuyer.value;
    var seasonId = value;

    instance
      // .post(`Common/get_line_approvePaperLayout_style_by_buyer_id/${id}`)
      .post(
        `Common/get_ie_line_approvePaperLayout_style_by_buyer_id/${
          encodeURIComponent(buyerId)}/${
            encodeURIComponent(seasonId)}`)
      .then((res) => setStyleValue(res.data.res));
  };

  useEffect(() => {
    loadBuyerOptions();
  }, []);
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetLineApprovedBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadSeasonOptions = (buyerId) => {
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });

    return instance
      .post(`Common/get_season_by_buyer/${
        encodeURIComponent(buyerId)}`)
      .then((res) => setSeasonOption(res.data.res));
  };

  debugger;
  const handleChangeOperation = (value) => {
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setWSNData([]);

    setIsShow(false);

    var buyer = selectedBuyer.value;
    var style = selectedStyle.value;
    var item = selectedItem.value;
    var operation = value;
    instance
      .post(
        `Common/get_approved_size_by_buyerid_styleid_itemid_operation/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(item)}/${
                encodeURIComponent(operation)}`
      )
      .then((res) => setSizeValue(res.data.res));
  };

  const handleChangeStyle = (value) => {
    // //console.log(value);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setWSNData([]);

    setIsShow(false);

    var id = value;
    instance
      .post(
        `Common/get_line_Approved_Item_by_styleId/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(id)}`
      )
      .then((res) => setItemValue(res.data.res));
  };

  // const handleChangeItem = (value) => {
  //   // //console.log(value);
  //   setSelectedSize({ label: "", value: "" });
  //   setSizeValue(null);
  //   setSelectedTotalWS({ label: "", value: "" });
  //   setTotalWSValue(null);
  //   setWSNData([]);

  //   setIsShow(false);
  //   var item = value;
  //   var buyer = selectedBuyer.value;
  //   var style = selectedStyle.value;
  //   instance
  //     .post(
  //       `Common/get_line_Approved_size_buyerid_styleid_itemid/${buyer}/${style}/${item}`
  //     )
  //     .then((res) => setSizeValue(res.data.res));
  // };

  const FindMasterPaperLayout = (masterid, wsnvalue) => {
    var result;
    instance
      .post(`PaperLayout/GetMasterByID/${
        encodeURIComponent(masterid)}/${
          encodeURIComponent(wsnvalue)}`)
      .then((res) => {
        result = res.data.res;
        if (result) {
          setButtonName("View");
          debugger;
          setTotalWSN(res.data.res.totalWorkstation);
          setPaperMasterId(res.data.res.id);
        }
      });
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const resetForm = (e) => {
    e.preventDefault();
    //setDisableValue(true);
    //setDisableValue(true);
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedStyle({ label: "", value: "" });
    setStyleValue(null);
    setSelectedItem({ label: "", value: "" });
    setItemValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);
    setIsShow(false);
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);

    reset({ buyer: null, addnodeafter: "" });
  };

  const handleChangeItem = (value) => {
    setSelectedOperation({ label: "", value: "" });
    setOperationValue(null);
    setSelectedSize({ label: "", value: "" });
    setSizeValue(null);

    var buyerid = selectedBuyer.value;
    var styleid = selectedStyle.value;
    var itemid = value;
    return instance
      .post(
        `Common/get_approved_operation_by_buyerid_styleid_itemid/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(styleid)}/${
              encodeURIComponent(itemid)}`
      )
      .then((res) => {
        var operationList = res.data.res;
        setOperationValue(operationList);
      });
  };

  debugger;
  const handleChangAmendment = (value) => {
    setSelectedTotalWS({ label: "", value: "" });
    setTotalWSValue(null);
    setWSNData([]);

    setIsShow(false);
    var sizeid = value;
    var buyerid = selectedBuyer.value;
    var styleid = selectedStyle.value;
    var itemid = selectedItem.value;
    var oprationid = selectedOperation.value;

    instance
      .post(
        `Common/get_line_Approved_workStation_buyerid_styleid_itemid/${
          encodeURIComponent(buyerid)}/${
            encodeURIComponent(styleid)}/${
              encodeURIComponent(itemid)}/${
                encodeURIComponent(sizeid)}/${
                  encodeURIComponent(oprationid)}`
      
      )
      .then((res) => {
        console.log("totalWS", res.data.res);
        setTotalWSValue(res.data.res);
      });
  };

  const AddMaster = (e) => {
    const id = paperMasterId;
    var Token = localStorage.getItem("token");
    var src =
      ReportBaseURL + "IE/MasterPaperLayout/MasterPaperLayoutVisual.aspx?";
    src = src + "tkcnfrce=" + Token + "&Id=" + id + "&IsApproved=" + "";
    //Create a dynamic iframe here and append this to div tag
    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const backToList = () => {
    history.goBack();
    reset();
  };

  return (
    <>
      {/* <div className="jumbotron">
                <div className="row form-group">
                    <div className="col-md-4">
                        <label className="col-md-2">Buyer:</label>
                        <div className="col-md-4 ">

                        </div>
                    </div>
                </div>
            </div> */}

      <div id="accordion">
        <div className="card">
          <div className="card-header" id="headingOne">
            <h5 className="mb-0">
              {selectedBuyer.label &&
              selectedStyle.label &&
              selectedItem.label &&
              selectedSize.label &&
              selectedTotalWS.label ? (
                <button
                  className="btn btn-link"
                  data-toggle="collapse"
                  data-target="#collapseOne"
                  aria-expanded="true"
                  aria-controls="collapseOne"
                  style={{
                    fontSize: "11px",
                    fontWeight: "bold",
                    fontFamily: "Roboto",
                    color: "rgb(60, 141, 188)",
                  }}
                >
                  {selectedBuyer.label +
                    " >> " +
                    selectedStyle.label +
                    " >> " +
                    selectedItem.label +
                    " >> " +
                    selectedSize.label +
                    " (" +
                    selectedTotalWS.value +
                    ")"}
                </button>
              ) : null}
            </h5>
          </div>

          <div
            id="collapseOne"
            className="collapse show"
            aria-labelledby="headingOne"
            data-parent="#accordion"
          >
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);
                              // reset({season=""});
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                              loadSeasonOptions(e.value);
                            }}
                            value={{
                              //how to access label here?
                              value: value,
                              label: value,
                            }}
                            defaultValue={{
                              //how to access label here?
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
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
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Season:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={seasonOption}
                            onChange={(e) => {
                              onChange(e.label);
                              // reset({season=""});
                              setSelectedSeason({
                                label: e.label,
                                value: e.value,
                              });
                              handleChangeBuyer(e.value);
                            }}
                            value={{
                              //how to access label here?
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                            defaultValue={{
                              //how to access label here?
                              value: selectedSeason.value,
                              label: selectedSeason.label,
                            }}
                          />
                        )}
                        name="season"
                        control={control}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Style:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={styleValue ? styleValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                handleChangeStyle(val.value),
                                setSelectedStyle({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedStyle.label,
                              value: selectedStyle.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        GMT.Type:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="itemId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={itemValue ? itemValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                handleChangeItem(val.value),
                                setSelectedItem({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedItem.label,
                              value: selectedItem.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Operation:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="itemId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={operationValue ? operationValue : []}
                            onChange={(val) =>
                              onChange(
                                (val.label, val.value),
                                handleChangeOperation(val.value),
                                setSelectedOperation({
                                  label: val.label,
                                  value: val.value,
                                })
                              )
                            }
                            value={{
                              label: selectedOperation.label,
                              value: selectedOperation.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">Size:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="size"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={sizeValue ? sizeValue : []}
                            onChange={(value) => {
                              ////debugger;
                              onChange(
                                (value.value, value.label),
                                handleChangAmendment(value.value),
                                setSelectedSize({
                                  label: value.label,
                                  value: value.value,
                                })
                              );
                            }}
                            value={{
                              label: selectedSize.label,
                              value: selectedSize.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Total Workstations:{" "}
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        control={control}
                        name="workstation"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            cacheOptions
                            defaultOptions
                            styles={{
                              // Fixes the overlapping problem of the component
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={totalWSValue ? totalWSValue : []}
                            onChange={(value) => {
                              ////debugger;
                              onChange(
                                (value.value,
                                value.label,
                                value.masterpaperlayoutid),
                                setSelectedTotalWS({
                                  label: value.label,
                                  value: value.value,
                                }),
                                // FindMasterPaperLayout(value.masterpaperlayoutid,value.value )
                                setPaperMasterId(value.masterpaperlayoutid)
                              );
                            }}
                            value={{
                              label: selectedTotalWS.label,
                              value: selectedTotalWS.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className=" col-lg-12">
                    <ul className="list-inline mb-1  pull-right">
                      <li className="list-inline-item">
                        {selectedBuyer.label &&
                        selectedStyle.label &&
                        selectedItem.label &&
                        selectedSize.label &&
                        selectedTotalWS.label ? (
                          <button
                            style={{ borderRadius: "5px" }}
                            type="submit"
                            className="btn btn-primary"
                            onClick={AddMaster}
                            data-placement="top"
                            title={buttonName}
                            data-toggle="collapse"
                            // data-target="#collapseOne"
                            aria-expanded="true"
                            // aria-controls="collapseOne"
                          >
                            <i className="fa fa-search"></i>

                            {buttonName}
                          </button>
                        ) : (
                          <button
                            style={{ borderRadius: "5px" }}
                            disabled
                            type="submit"
                            className="btn btn-primary"
                            onClick={AddMaster}
                            data-placement="top"
                            title={buttonName}
                            data-toggle="collapse"
                            // data-target="#collapseOne"
                            aria-expanded="true"
                            // aria-controls="collapseOne"
                          >
                            <i className="fa fa-search"></i>

                            {buttonName}
                          </button>
                        )}
                      </li>

                      <li className="list-inline-item">
                        <button
                          style={{ borderRadius: "5px" }}
                          type="reset"
                          className="btn btn-danger"
                          onClick={resetForm}
                          data-toggle="tooltip"
                          data-placement="Reset"
                          title="Reset"
                        >
                          <i className="fa fa-repeat"> </i> Reset
                        </button>
                      </li>
                      <li className="list-inline-item">
                        <button
                          style={{ borderRadius: "5px" }}
                          type="button"
                          className="btn btn-info"
                          onClick={backToList}
                          data-toggle="tooltip"
                          data-placement="Back"
                          title="Close"
                        >
                          <i className="fa fa-arrow-left"> </i> Back
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* <div className="form-row">
                <div className="form-group col-md-12">
                  <div className=" col-lg-12">
                    <ul className="list-inline mb-1  pull-right">
                      <li className="list-inline-item">
                        {selectedBuyer.label &&
                        selectedStyle.label &&
                        selectedItem.label &&
                        selectedSize.label &&
                        selectedTotalWS.label ? (
                          <button
                            type="submit"
                            className="btn btn-primary"
                            onClick={AddMaster}
                            data-placement="top"
                            title={buttonName}
                            data-toggle="collapse"
                            // data-target="#collapseOne"
                            aria-expanded="true"
                            // aria-controls="collapseOne"
                          >
                            <i className="fa fa-search"></i>

                            {buttonName}
                          </button>
                        ) : (
                          <button
                            disabled
                            type="submit"
                            className="btn btn-primary"
                            onClick={AddMaster}
                            data-placement="top"
                            title={buttonName}
                            data-toggle="collapse"
                            // data-target="#collapseOne"
                            aria-expanded="true"
                            // aria-controls="collapseOne"
                          >
                            <i className="fa fa-search"></i>

                            {buttonName}
                          </button>
                        )}
                      </li>

                      <li className="list-inline-item">
                        <button
                          type="reset"
                          className="btn btn-danger"
                          onClick={resetForm}
                          data-toggle="tooltip"
                          data-placement="Reset"
                          title="Reset"
                        >
                          <i className="fa fa-repeat"> </i> Reset
                        </button>
                      </li>
                      <li className="list-inline-item">
                        <button
                          type="button"
                          className="btn btn-info"
                          onClick={backToList}
                          data-toggle="tooltip"
                          data-placement="Back"
                          title="Close"
                        >
                          <i className="fa fa-arrow-left"> </i> Back
                        </button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PaperlayoutReportVisual;
