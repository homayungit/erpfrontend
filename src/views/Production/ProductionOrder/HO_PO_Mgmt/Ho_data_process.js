import React, { useState, useEffect ,useContext} from "react";
import instance from "src/axios/axiosHeader";
import { useForm } from "react-hook-form";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import GlobalValue from "src/GlobalValue";
function Ho_data_process() {
    const globalValue = useContext(GlobalValue);
    const [fromDate, setFromDate] = useState(null);
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  useEffect(() => {
    getDate();
  }, []);
  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    let month = String(d.getMonth() + 1);

    let lastmonth;
    if (String(d.getMonth()) == "0") {
      lastmonth = "12";
    } else {
      lastmonth = String(d.getMonth() + 1);
    }

    let day = String(d.getDate());
    let lastmonthday;
    if (day.length > 1) {
      lastmonthday = String(d.getDate());
    } else {
      lastmonthday = String(d.getDate());
    }
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (lastmonth.length < 2) lastmonth = "0" + lastmonth;

    if (day.length < 2) day = "0" + day;
    if (lastmonthday.length < 2) lastmonthday = "0" + lastmonthday;

    const fromdate = `${year}-${lastmonth}-${lastmonthday}`;
    const today = `${year}-${month}-${day}`;

    setFromDate(fromdate);
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });
  const resetForm = (e) => {
    setFromDate("");
    getDate();
  };
  const handleProcess = async() => {
    const getDataBySetcode = {  ...globalValue };
  //  await instance
  //   .post(`head_office/ho_po_data_process/${
  //     encodeURIComponent(globalValue.userid)}`)
  //   .then((res) => {
  //       if (res.data.res==="Success") {
  //           toast.success("Successfully Processed Data.");
  //       }else{
  //           toast.error("Error to Process data...!!!");
  //       }  
  //   })
  //   .catch((err) => {
  //     toast.error("Error to Process data...!!!");
  // });
    
  };
  return (
    <>
      <ToastLoad />
      <div className="card">
        <div>
          <div className="card-body">
            <div className="form-row pt-2">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">
                      Process Date:{" "}
                    </label>
                  </div>
                  <div className="col-lg-7">
                    <input
                      type="date"
                      style={inputStyle}
                      name="fromDate"
                      id="fromDate"
                      // defaultValue={fromDate}
                      value={fromDate}
                      onChange={(e) => {
                      //  debugger;
                        setFromDate(e.target.value);
                      }}
                      ref={register}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-success"
                    onClick={() => handleProcess()}
                  >
                    <i className="fa fa-refresh"> </i> Data Process 
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Ho_data_process