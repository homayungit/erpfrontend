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
import ToastLoad from "src/reusable/ToastLoad";

function BuyerSeasonWiseTotalOrder() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "All",
    value: 0,
  });

  const [buyerOption, setBuyerOption] = useState();
  const [fromdate, setFromDate] = useState(null);
  const [todate, setToDate] = useState(null);
  const [btnDisable, setBtnDisable] = useState(true);

  const inputStyle = {
    width: "100%",
    height: "36px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  debugger;
  useEffect(() => {
    loadBuyerOptions();
  }, []);
  const loadBuyerOptions = () => {
    return instance.post("Common/GetDropDownBuyer").then((res) => {
      var data = res.data.res;
      data.unshift({ value: 0, label: " All " });
      setBuyerOption(res.data.res);
    });
  };

  const { register, reset, control } = useForm({
    mode: "onTouched",
  });

  const resetForm = (e) => {
    e.preventDefault();
    setFromDate(null);
    setToDate(null);
    // setBtnDisable(true);
    setSelectedBuyer({ label: "All", value: 0 });
    // setSeason(null);
    reset({ buyer: null, addnodeafter: "", fromdate: null, todate: null });
  };

  const handelChangeToDate = (e) => {
    if (fromdate > e.target.value || fromdate === null) {
      toast.warn("From Date Cannot be grater then To Date");
      setBtnDisable(true);
    } else {
      // setBtnDisable(false)
      setToDate(e.target.value);
    }
  };

  const handelChangeFromDate = (e) => {
    if (todate < e.target.value && todate != null) {
      toast.warn("To Date Cannot be less then From Date");
      setBtnDisable(true);
    } else {
      // setBtnDisable(false)
      setFromDate(e.target.value);
    }
  };

  const handleViews = () => {
    // var fromdate = fromdate.val();
    // var todate = todate.val();

    // var buyerid = selectedBuyer.value === undefined ? '0' : selectedBuyer.value;

    // if(Date.parse(fromdate) > Date.parse(todate)){
    //     toast.warn("From Date cannot be grater then To Date");
    //  }
    //  else{

    // var Token = localStorage.getItem("token");
    // var src = ReportBaseURL + "Production/BuyerSeasonWiseTotalQuantity/BuyerSeasonWiseTotalQuantity.aspx?";
    // src = src + "tkcnfrce=" + Token + "&buyerid=" + buyerid + "&fromdate=" + fromdate+ "&todate=" + todate;
    // //Create a dynamic iframe here and append this to div tag
    // var iframe =
    //     '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
    //     src +
    //     '" allowfullscreen></iframe>';
    // window.open(src, "_blank");
    // window.focus();
    //  }

    var buyerid = selectedBuyer.value === undefined ? "0" : selectedBuyer.value;

    if (
      todate === null ||
      (todate === "" && fromdate === null) ||
      (fromdate === "" && fromdate > todate)
    ) {
      toast.warn("From Date cannot be grater then To Date");
      return;
    } else {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Production/BuyerSeasonWiseTotalQuantity/BuyerSeasonWiseTotalQuantity.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&buyerid=" +
        buyerid +
        "&fromdate=" +
        fromdate +
        "&todate=" +
        todate;
      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    }
  };

  return (
    <>
      <ToastLoad />

      <div id="accordion">
        <div className="card">
          <div className="card-header" id="headingOne">
            <h5 className="mb-0">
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
              ></button>
            </h5>
          </div>

          <div
          // id="collapseOne"
          // className="collapse show"
          // aria-labelledby="headingOne"
          // data-parent="#accordion"
          >
            <div className="card-body">
              <div className="form-row">
                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label">Buyer:</label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            options={buyerOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              //how to access label here?
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                            // defaultValue={{

                            //     value: selectedBuyer.value,
                            //     label: selectedBuyer.label,
                            // }}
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
                      <label
                        style={{ paddingTop: "10px" }}
                        className="control-label required"
                      >
                        From Date:{""}
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="fromdate"
                        id="fromdate"
                        value={fromdate}
                        onChange={handelChangeFromDate}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label
                        style={{ paddingTop: "10px" }}
                        className="control-label required"
                      >
                        To Date:{" "}
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="date"
                        style={inputStyle}
                        name="todate"
                        id="todate"
                        value={todate}
                        onChange={handelChangeToDate}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className=" col-lg-12 pull-left">
                    <ul className="list-inline mb-1 pull-left">
                      <li className="list-inline-item">
                        <button
                          //disabled={btnDisable}
                          disabled=""
                          type="submit"
                          onClick={() => handleViews()}
                          className="btn btn-primary"
                          data-placement="top"
                          title="View"
                          data-toggle="collapse"
                          data-target="#collapseOne"
                          aria-expanded="true"
                          aria-controls="collapseOne"
                        >
                          <i className="fa fa-search"></i>View
                        </button>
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
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default BuyerSeasonWiseTotalOrder;
