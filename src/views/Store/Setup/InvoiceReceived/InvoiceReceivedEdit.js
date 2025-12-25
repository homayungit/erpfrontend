import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory, useParams } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import { white } from "@cimpress/react-components/lib/colors";

function InvoiceReceivedEdit() {
  const { Id } = useParams();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const [invoiceNoOption, setInvoiceNoOption] = useState();
  const [selectedInvoiceNo, setSelectedInvoiceNo] = useState({
    label: "",
    value: 0,
  });
  const [itemCodeOption, setItemCodeOption] = useState();
  const [selectedItemCode, setSelectedItemCode] = useState({
    label: "",
    value: 0,
  });
  const [receivedDate, setReceivedDate] = useState(null);
  const [approveDate, setAppoveDate] = useState(null);
  const [remarks, setRemarks] = useState(null);
  const [approval, setAppoval] = useState(null);

  useEffect(() => {
    GetByID();
  }, []);

  const GetByID = async () => {
    debugger
    const result = await instance.post(
      `InvoiceReceived/get_invoice_received_by_id/${
        encodeURIComponent(Id)}`
    );
    setSelectedInvoiceNo({
      label: result.data.invoiceno,
      value: result.data.invoiceno,
    });
    setSelectedItemCode({
      label: result.data.fabriccolor,
      value: result.data.fabriccolor,
    });
    setReceivedDate(result.data.receiveddates);
    setAppoveDate(result.data.approvedates);
    setRemarks(result.data.remarks);
    setAppoval(result.data.comments)
  };

  const schema = Yup.object().shape({
    washtypename: Yup.string().required("WashType name is required"),
    remarks: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const handleChangeItem = (invo, style) => {
    setSelectedItemCode({ label: "", value: 0 });
    setItemCodeOption([]);
    instance
      .post(
        `Grn/grn_item_code_by_grn_invoice_itemno/${
          encodeURIComponent(invo)}/${
            encodeURIComponent(style)}/${
              encodeURIComponent(invo)}/${
                encodeURIComponent(invo)}`)
      .then((res) => setItemCodeOption(res.data.res));
  };

  const backToList = () => {
    history.goBack();
  };

  const PostAllData = () => {
    debugger;

    if (
      selectedInvoiceNo.label
    ) {
      instance
        .post(
          "InvoiceReceived/AddUpdateInvoiceReceived",
          JSON.stringify({
            id: Id,
            invoiceno: selectedInvoiceNo.label,
            fabriccolor: selectedItemCode.label,
            receiveddate: receivedDate,
            approvedate: approveDate,
            remarks: remarks,
            comments: approval,
            active: 1,
            ssogno: 0,
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          })
        )
        .then(
          (res) =>
            res.data == "Updated"
              ? toast.success(res.data)
              : toast.warning(res.data),

          setTimeout(function () {
            backToList();
          }, 1000)
        )
        .catch((error) => console.log(error));
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }
  };

  return (
    <div>
      <ToastLoad />
      <div className="row">
        <div className="form-group col-md-6">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-5  control-label">Invoice:</label>
              <div className="col-md-7" style={{border: "2px"}}>
                <Controller
               
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                   
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999, backgroundColor: "green" }),
                      }}
                      options={invoiceNoOption}
                      onChange={(e) => {
                        setSelectedInvoiceNo({
                          label: e.label,
                          value: e.value,
                        });
                        handleChangeItem(selectedInvoiceNo.label, e.value);
                      }}
                      value={{
                        value: selectedInvoiceNo.value,
                        label: selectedInvoiceNo.label,
                      }}
                      isDisabled
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* <div className="row">
        <div className="form-group col-md-6">
          <div className="row">
            <div className="col-md-5 text-right">
              <label className="control-label">Fabric Color:</label>
            </div>
            <div className="col-md-7">
              <Controller
                render={() => (
                  <Select
                    styles={{
                      menu: (provided) => ({ ...provided, zIndex: 9999 }),
                    }}
                    options={itemCodeOption}
                    onChange={(e) => {
                      setSelectedItemCode({ label: e.label, value: e.value });
                    }}
                    value={{
                      value: selectedItemCode.value,
                      label: selectedItemCode.label,
                    }}
                    isDisabled
                  />
                )}
                name="buyerid"
                control={control}
                ref={register({ required: true })}
               
              />
            </div>
          </div>
        </div>
      </div> */}
      <div className="row">
        <div className="form-group col-md-6">
          <div className="row">
            <div className="col-lg-5 text-right">
              <label className="control-label">Received Date: </label>
            </div>
            <div className="col-lg-7">
              <input
                type="date"
                style={inputStyle}
                name="fromdate"
                id="fromdate"
                value={receivedDate}
                // value={fromdate}
                onChange={(e) => {
                  setReceivedDate(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="form-group col-md-6">
          <div className="row">
            <div className="col-lg-5 text-right">
              <label className="control-label">Approval: </label>
            </div>
            <div className="col-lg-7">
              <input
                autocomplete="off"
                type="text"
                style={inputStyle}
                name="approval"
                id="approval"
                value={approval}
                defaultValue={approval}
                // value={fromdate}
                onChange={(e) => {
                  setAppoval(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="form-group col-md-6">
          <div className="row">
            <div className="col-lg-5 text-right">
              <label className="control-label">Approve Date: </label>
            </div>
            <div className="col-lg-7">
              <input
                type="date"
                style={inputStyle}
                name="todate"
                id="todate"
                value={approveDate}
                // value={fromdate}
                onChange={(e) => {
                  setAppoveDate(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="form-group col-md-6">
          <div className="row">
            <div className="col-lg-5 text-right">
              <label className="control-label">Remarks: </label>
            </div>
            <div className="col-lg-7">
              <input
                autocomplete="off"
                type="text"
                style={inputStyle}
                name="todate"
                id="todate"
                value={remarks}
                // value={fromdate}
                onChange={(e) => {
                  setRemarks(e.target.value);
                }}
                ref={register}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="row form-group">
        <div className="col-lg-6">
          <ul className="list-inline m-0 pull-right">
            <li className="list-inline-item">
              <button
                className="btn btn-primary"
                onClick={(e) => {
                  PostAllData();
                }}
                // disabled={isSubmitDisabled}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                update
              </button>
            </li>

            <li className="list-inline-item">
              <button
                type="button"
                onClick={backToList}
                className="btn btn-info"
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
  );
}
export default InvoiceReceivedEdit;
