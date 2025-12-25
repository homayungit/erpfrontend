import React, { useState, useEffect } from "react";
import instance from "src/axios/axiosHeader";
import { useForm } from "react-hook-form";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import LoaderBar from "src/reusable/LoaderBar";

function StockProcess() {
  const [fromDate, setFromDate] = useState(null);
  const [isLoding, SetIsLoading] = useState(false);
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
    debugger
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

    setFromDate(today);
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });
  const resetForm = (e) => {
    setFromDate("");
    getDate();
  };
  const handleUpload = async() => {
    SetIsLoading(true);
    
    await instance
      .post(`DecathlonStock/get_send_data_list/${
        encodeURIComponent(fromDate)}`)
      .then((res) => {
        var result = JSON.parse(res.data.res);
        if (result) {
        console.log(result);


        // const ApiInfo = {
        //   ApiAuth: "https://preprod.idpdecathlon.oxylane.com/as/token.oauth2",
        //   ApiKey: "bf28793f-4b3b-4956-b56d-b304453983f2",
        //   ApiStock:
        //     "https://api.preprod.decathlon.net/psv/dev/api/v2/biz_stock/declare_stock_list_by_api",
        //   Basic:
        //     "QzI3M2ZmOWJjY2Q2NmY5YjcxYTlhOGI3YzUzYmY4M2M3ZjRiZjcyMjI6U1c1ZHFrS01kcERhVE1keEpoNTFtUjY4NmZWSXQyclZGZ1hidE1hVTZFUkFtRTdkcm1KdTV6TGdoem5GTVNuUg==",
        //     StockData:result
        // };
      
        const ApiInfo={
          ApiAuth:"https://idpdecathlon.oxylane.com/as/token.oauth2",
          ApiKey :"215fc6e9-d4d3-4783-9858-a0a33a89d82d",
          ApiStock:"https://api.decathlon.net/psv/prod/api/v2/biz_stock/declare_stock_list_by_api",
          Basic :"Q2QwZDEwNWMzOWM2NGIzMWE4MDJmMmVhYjNmNmFiNWFjZjUzY2EwYzM6UzV3aUtiV3ZkQmlIakVOYnRMMU50R1FiV2VnaTg3UnRWaHMwTjNyUTdTS3BuMUtuU1ZNNU9uOEswOFUzRGc1RQ==",
        StockData:result
        }

        instance
        .post('DecathlonStock/StockProcess', ApiInfo)
        .then((res) => {
          if (res.status === 200) {
            toast.success("Successfully Uploaded...!!!");
            SetIsLoading(false);
          } else {
            toast.error("Error to send data ...!!!");
            SetIsLoading(false);

          }
        })
        .catch((error) => {
          console.log(error);
          SetIsLoading(false);

        });




        } else {
          toast.error("No Data Found.");
        }
      });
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
                    onClick={() => handleUpload()}
                  >
                    <i className="fa fa-refresh"> </i> Process to Send
                  </button>
                  <button className="btn btn-danger" onClick={resetForm}>
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        {!isLoding ? (null  ) : (
            <LoaderBar />
          )}
      </div>
    </>
  );
}

export default StockProcess;
