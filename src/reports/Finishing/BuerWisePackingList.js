import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import ReportBaseURL from "src/axios/ReportUrl";
import makeAnimated from "react-select/animated";

function BuerWisePackingList() {
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [selectedPo, setSelectedPo] = useState(null);
  const [poOption, setPoOption] = useState([]);
  const [selectedPoList, setSelectedPoList] = useState(null);
  const [selectedPoNameList, setSelectedPoNameList] = useState(null);
  const [groupType, setGroupType] = useState("Yes");

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };
  const { register, control } = useForm({
    mode: "onTouched",
  });

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  // const loadBuyerOptions = () => {
  //   var filteredArray = [],
  //     vArray = [
  //       "23",
  //       "18",
  //       "93",
  //       "1",
  //       "22",
  //       "25",
  //       "15",
  //       "64",
  //       "11",
  //       "3",
  //       "106",
  //       "26",
  //     ];

  //   return instance
  //     .post("PolyPackCommon/get_ppc_buyer_poly_rpt")
  //     .then((res) => {
  //       debugger;
  //       filteredArray = res.data.res.filter((item) =>
  //         vArray.includes(item.value)
  //       );
  //       setBuyerOption(filteredArray);
  //       // setBuyerOption(res.data.res);
  //       // handleChangeBuyer(26, 0);
  //     });
  // };

  const loadBuyerOptions = () => {
    return instance
      .post("PolyPackCommon/get_ppc_buyer_poly_rpt")
      .then((res) => {
        debugger;

        setBuyerOption(res.data.res);
      });
  };

  const handleChangeBuyer = (buyerid, value) => {
    instance
      .post(
        `PackingList/get_packing_combine_po/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(value)}`
      )
      .then((res) => setPoOption(res.data.res));
  };

  const handlePackingTypeChange = (e) => {
    setGroupType(e.target.value);
  };

  const resetForm = (e) => {
    setSelectedPo(null);
    setPoOption([]);
    setSelectedPoList(null);
    setSelectedPoNameList(null);
    setSelectedBuyer({ label: "DECATHLON", value: 26 });
    handleChangeBuyer(26, 0);
  };

  const handleViews = () => {
    const BuyerId = selectedBuyer.value;
    const PoNo = selectedPoList ? selectedPoList : "";

    if (BuyerId && PoNo) {
      var Token = localStorage.getItem("token");
      var src =
        ReportBaseURL +
        "Finishing/BuyerWisePackingList/BuyerWisePackingList.aspx?";
      src = src + "tkcnfrce=" + Token + "&BuyerId=" + BuyerId + "&PoNo=" + PoNo;

      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All The Required Fields...!!!");
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">Buyer:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={buyerOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedPo(null);
                            setPoOption([]);
                            setSelectedPoList(null);
                            setSelectedPoNameList(null);
                            handleChangeBuyer(e.value, 0);
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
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
              <div className="form-group col-md-4">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">
                      Po No:
                    </label>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="size"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            isMulti
                            isClearable
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 99999,
                              }),
                              clearIndicator: ClearIndicatorStyles,
                            }}
                            className="basic-multi-select"
                            classNamePrefix="select"
                            options={poOption}
                            value={selectedPo}
                            components={animatedComponents}
                            onChange={(e) => {
                              if (e) {
                                setSelectedPo(e);
                                var po = e.map(function (item) {
                                  return item["value"];
                                });

                                var polist;
                                for (let i = 0; i < po.length; i++) {
                                  if (i == 0) {
                                    polist = po[i];
                                  } else {
                                    polist = polist + "*" + po[i];
                                  }
                                }

                                setSelectedPoList(polist);
                                // var poGrp = po.toString();
                                // setSelectedPoList(poGrp);
                              } else {
                                setSelectedPo(null);
                                setSelectedPoList(null);
                              }
                            }}
                            onInputChange={(e, value) => {
                              if (value !== "") {
                                debugger;
                                handleChangeBuyer(selectedBuyer.value, e);
                              }
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-group col-md-5">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{ borderRadius: "5px" }}
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    style={{ borderRadius: "5px" }}
                    className="btn btn-danger"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
              {/* <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Show Group Wise:</label>
                  </div>
                  <div className="col-lg-8">
                    <input
                      type="radio"
                      value="Yes"
                      checked={groupType === "Yes"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "#ED06ED", fontWeight: "bold" }}>
                      Yes
                    </span>
                    <input
                      style={{ marginLeft: "20px", color: "blue" }}
                      type="radio"
                      value="No"
                      checked={groupType === "No"}
                      onChange={handlePackingTypeChange}
                    />{" "}
                    <span style={{ color: "#ED06ED", fontWeight: "bold" }}>
                      No
                    </span>
                  </div>
                </div>
              </div> */}
            </div>
            {/* <div className="form-row">
              <div className="form-group col-md-12">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{ borderRadius: "5px" }}
                    className="btn btn-primary"
                    onClick={() => handleViews()}
                  >
                    <i className="fa fa-search"> </i> View
                  </button>
                  <button
                    style={{ borderRadius: "5px" }}
                    className="btn btn-danger"
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      </div>
    </>
  );
}
export default BuerWisePackingList;
