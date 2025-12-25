import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import { BulkDataToStringFn } from "src/CommonFunction";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import LoaderBar from "src/reusable/LoaderBar";
import { white } from "@cimpress/react-components/lib/colors";
import { Label } from "@material-ui/icons";
import ReportBaseURL from "src/axios/ReportUrl";
// require("./Customstyles.css");


function AccessoriesAndTrims() {
  const nodeRef = useRef(null);
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    color: "black",
  };

  const [isdeletePermit, setIsdeletePermit] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [selectedInvoice, setSelectedInvoice] = useState({
    label: "",
    value: 0,
  });
  const [invoiceDDLData, setInvoiceDDLData] = useState([]);

  const [reqNoOption, setReqNoOption] = useState();
  const [selectedReqNo, setSelectedReqNo] = useState({ label: "", value: 0 });
  const [invoiceNoOption, setInvoiceNoOption] = useState();
  const [selectedInvoiceNo, setSelectedInvoiceNo] = useState({
    label: "",
    value: 0,
  });
  const [itemNoOption, setItemNoOption] = useState();
  const [selectedItemNo, setSelectedItemNo] = useState({ label: "", value: 0 });

  const [itemColorOption, setItemColorOption] = useState();
  const [selectedItemColor, setSelectedItemColor] = useState({
    label: "",
    value: 0,
  });

  const [styleOption, setStyleOption] = useState();
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [buydateOption, setBuydateOption] = useState();
  const [selectedBuydate, setSelectedBuydate] = useState({ label: "", value: 0 });



  const [pdmItemCode, setPdmItemCode] = useState([]);
  const [selectedPdmItemCode, setSelectedPmItemCode] = useState({
    label: "",
    value: 0,
  });

  const [itemName, setItemName] = useState([]);
  const [selectedItemName, setSelectedItemName] = useState({
    label: "",
    value: 0,
  });











  const [disableBtn, setDisableBtn] = useState(false);

  const [data, setData] = useState([]);

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
    setSelectedBuyer({ label: "", value: 0 });
    setData([]);
  };

  const loadReqOptions = () => {
    var val = 0;
    instance
      .post(`Grn/req_no/${encodeURIComponent(val)}`)
      .then((res) => setReqNoOption(res.data.res));
  };




  const handleChangeInvoice = (season,buydate) => {

    setSelectedStyle([]);
    setStyleOption([]);
    setInvoiceDDLData([]);
    setSelectedInvoice({ label: "", value: 0 });
    setItemName([]);
    setSelectedItemName({ label: "", value: 0 });

    instance
      .post(`AccessoriesIssue/get_req_style/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(season)}/${encodeURIComponent(buydate)}`)
        
      .then((res) => setStyleOption(res.data.res));
  };




  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );


  useEffect(() => {
    loadReqOptions();
    loadBuyerOptions();
    GetUserDeletepermission();
  }, []);




  
const handleViews = () => {
  debugger;

    // encodeURIComponent("0")
    var buyerid =  encodeURIComponent(selectedBuyer.value);
    var seasonid =  encodeURIComponent(selectedSeason.value);
    var buydate =  encodeURIComponent(selectedBuydate.label?selectedBuydate.label:'0');
    var styleid =  encodeURIComponent(selectedStyle.value);
    var invoice =  encodeURIComponent(selectedInvoice.label);
    var itemname =  encodeURIComponent(selectedItemName.label);

    // var invoice =  encodeURIComponent(selectedInvoiceNo.label) ?  encodeURIComponent(selectedInvoiceNo.label) : '0';
    // var style = encodeURIComponent(selectedStyle.label) ?  encodeURIComponent(selectedStyle.label) : '0';
    // var fabricColor = encodeURIComponent(selectedItemCode.label) ? encodeURIComponent(selectedItemCode.label) : '0';
    // var itemCode = encodeURIComponent(selectedPdmItemCode.label) ? encodeURIComponent(selectedPdmItemCode.label) : '0';
    // var itemName = selectedItemName.label ? encodeURIComponent(selectedItemName.label) : '0';

    if(buyerid && seasonid && buydate && styleid && invoice && itemname ) {

      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "StoreRoom/AccessoriesAndTrims/AccessoriesAndTrims.aspx?";
      src =
      src +
      "tkcnfrce=" +
      Token +
      "&buyerid=" +
      buyerid +
      "&seasonid=" +
      seasonid +
      "&buydate=" +
      buydate+
      "&styleid=" +
      styleid+
      "&invoice=" +
      invoice+
      "&itemname=" +
      itemname;
  
    
      window.open(src, "_blank");
      window.focus();
    }
   
   else {
    debugger;
    toast.error("Please Select All The Required Fields...!!!");
  }
};




    const getBuyDate = (season) => {
    
      setSelectedBuydate({ label: "", value: '' });
      setBuydateOption([]);
      setSelectedStyle([]);
      setStyleOption([]);
      setInvoiceDDLData([]);
      setSelectedInvoice({ label: "", value: 0 });
      setItemName([]);
      setSelectedItemName({ label: "", value: 0 });

  if(selectedBuyer.value==1){
    instance
        .post(`AccessoriesIssue/get_req_buydate/${
          encodeURIComponent(selectedBuyer.value)}/${
            encodeURIComponent(season)}`)
        .then((res) => setBuydateOption(res.data.res));
  
      setData([]);
  }
    
    };


  const loadGRNInvoiceOptions = ( BuyerId, season, buydate, style) => {
    setSelectedInvoice({label:'',value:''});
    setInvoiceDDLData([]);
    setItemName([]);
    setSelectedItemName({ label: "", value: 0 });

    return instance
      .post(
        `AccessoriesIssue/get_grn_invoice/${
          encodeURIComponent(BuyerId)}/${
            encodeURIComponent(season)}/${
              encodeURIComponent(buydate)}/${
              encodeURIComponent(style)}`
      )
      .then((res) => setInvoiceDDLData(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedBuydate({ label: "", value: '' });
    setBuydateOption([]);
    setSelectedStyle([]);
    setStyleOption([]);
    setInvoiceDDLData([]);
    setSelectedInvoice({ label: "", value: 0 });
    setItemName([]);
    setSelectedItemName({ label: "", value: 0 });

    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setData([]);
  };




  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const loadItem = (buyer, seasonid, buydate, style, invoice) => {
    setSelectedPmItemCode({ label: "", value: 0 });
    setSelectedItemName({label: '', value: '', });
      
    setData([]);

    instance
      .post(
        `AccessoriesIssue/get_itemName_by_buyer_season_invoice/${
          encodeURIComponent(buyer)}/${
            encodeURIComponent(seasonid)}/${
              encodeURIComponent(buydate)}/${
              encodeURIComponent(style)}/${
              encodeURIComponent(invoice)}`
      )
      .then((res) => setItemName(res.data.res));
  };




  const resetForm = () => {
    setDisableBtn(false);
    setSelectedBuyer({ label: "", value: 0 });
    setSelectedSeason({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedInvoice({ label: "", value: 0 });
    setInvoiceNoOption([]);
    setSelectedPmItemCode({ label: "", value: 0 });
    setPdmItemCode([]);

    setSelectedReqNo({ label: "", value: 0 });
    setSelectedInvoiceNo({ label: "", value: 0 });
    //  setInvoiceNoOption([]);
    setSelectedItemNo({ label: "", value: 0 });
    setItemNoOption([]);
    setSelectedItemColor({ label: "", value: 0 });
    setItemColorOption([]);

    setSelectedStyle({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedItemName({ label: "", value: 0 });
    setItemName([]);

    setData([]);
  };



  return (
    <>
      <div>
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
                    <div className="col-md-4 text-right">
                      <label className="control-label required">Buyer:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={buyerOption}
                            onChange={(e) => {
                              handleChangeBuyer(e.value);
                  
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                          // isDisabled={data.length>0 && true}
                          />
                        )}
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                      // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Season:
                      </label>
                      <div className="col-md-8 ">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                getBuyDate(e.value);
                                handleChangeInvoice(e.value,'0');
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                               
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                            // isDisabled={data.length>0 && true}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div hidden={selectedBuyer.value==1?false:true} className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label required">Buy Date:</label>
                    <div className="col-md-8 ">
                      <Controller
                        control={control}
                        name="styleId"
                        render={() => (
                          <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={buydateOption}
                          onChange={(e) => {
                            handleChangeInvoice(selectedSeason.value,e.label);
                            setSelectedBuydate({
                              label: e.label,
                              value: e.value,
                            });
                         
                          }}
                          value={{
                            value: selectedBuydate.value,
                            label: selectedBuydate.label,
                          }}
                        // isDisabled={data.length>0 && true}
                        />
                        )}
                        ref={register}
                      />
                    </div>
                  </div>
                </div>
              </div>

               

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">Style :</label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="seasonid"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={styleOption}
                              onChange={(e) => {
                                // handleChangeItem(
                                //   selectedInvoiceNo.label,
                                //   e.value
                                // );
                                loadGRNInvoiceOptions(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedBuydate.label?selectedBuydate.label:'0',
                                  e.label
                                );

                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedStyle.value,
                                label: selectedStyle.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">
                        Invoice No:
                      </label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.label}
                            options={invoiceDDLData ? invoiceDDLData : []}
                       
                            onChange={(val) =>
                              onChange(
                                (val.label, val.value),
                               
                                // handleChangeItem(val.label, "0"),
                                loadItem(
                                  selectedBuyer.value,
                                  selectedSeason.value,
                                  selectedBuydate.label?selectedBuydate.label:'0',
                                  selectedStyle.label,
                                  val.label
                                ),
                                // refreshVreviousData(),
                                setSelectedInvoice({
                                  label: val.label,
                                  value: val.value,
                                }),
                                setData([])
                              )
                            }
                            value={{
                              label: selectedInvoice.label,
                              value: selectedInvoice.value,
                            }}
                          />
                        )}
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-md-4 text-right">
                      <label className="control-label required">Item Name:</label>
                    </div>
                    <div className="col-md-8">
                      <Controller
                        render={() => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={itemName}
                            onChange={(e) => {
                          
                              // handleChangeItemCode(selectedBuyer.value, selectedSeason.value,val.label);
                              setSelectedItemName({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedItemName.value,
                              label: selectedItemName.label,
                            }}
                          />
                        )}
                        name="buyerid"
                        control={control}
                        ref={register({ required: true })}
                      // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>

                

                <div className="form-group col-md-3">
                  <div className="pull-left" style={{ marginRight: "1.5em" }}>
                    <button className="btn btn-primary"    onClick={handleViews}>
                      <i className="fa fa-search fa-sm"></i> View
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger"
                      onClick={resetForm}
                      data-toggle="tooltip"
                      data-placement="Back"
                      title="Close"
                    >
                      <i className="fa fa-repeat"> </i> Reset
                    </button>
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
export default AccessoriesAndTrims;
