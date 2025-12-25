import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import LoaderBar from "src/reusable/LoaderBar";
import axios from "axios";
import qs from "qs";

function DecathlonStock() {
  const [isDisplay, setIsDisplay] = useState(false);
  const [data, setData] = useState([]);
  const [fromDate, setFromDate] = useState(null);
  const [isLoding, SetIsLoading] = useState(false);

  const { register, control } = useForm({
    mode: "onTouched",
  });

  const inputStyle = {
    width: "100%",
    height: "35px",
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

    setFromDate(today);
  };

  const resetForm = (e) => {
    setFromDate("");
    getDate();
  };

  const ApiInfo = {
    ApiAuth: "https://preprod.idpdecathlon.oxylane.com/as/token.oauth2",
    ApiKey: "bf28793f-4b3b-4956-b56d-b304453983f2",
    ApiStock:
      "https://api.preprod.decathlon.net/psv/dev/api/v2/biz_stock/declare_stock_list_by_api",
    Basic:
      "QzI3M2ZmOWJjY2Q2NmY5YjcxYTlhOGI3YzUzYmY4M2M3ZjRiZjcyMjI6U1c1ZHFrS01kcERhVE1keEpoNTFtUjY4NmZWSXQyclZGZ1hidE1hVTZFUkFtRTdkcm1KdTV6TGdoem5GTVNuUg==",
  };

  // const ApiInfo={
  //   ApiAuth:"https://idpdecathlon.oxylane.com/as/token.oauth2",
  //   ApiKey :"215fc6e9-d4d3-4783-9858-a0a33a89d82d",
  //   ApiStock:"https://api.decathlon.net/psv/prod/api/v2/biz_stock/declare_stock_list_by_api",
  //   Basic :"Q2QwZDEwNWMzOWM2NGIzMWE4MDJmMmVhYjNmNmFiNWFjZjUzY2EwYzM6UzV3aUtiV3ZkQmlIakVOYnRMMU50R1FiV2VnaTg3UnRWaHMwTjNyUTdTS3BuMUtuU1ZNNU9uOEswOFUzRGc1RQ=="
  // }
  const handleProcess = async () => {
    try {
      debugger;
      SetIsLoading(true);

      const loginInstance = axios.create({
        headers: {
          Authorization: "Basic " + ApiInfo.Basic,
          "content-Type": "application/x-www-form-urlencoded",
        },
      });

      loginInstance
        .post(
          ApiInfo.ApiAuth,
          qs.stringify({ grant_type: "client_credentials" })
        )
        .then((resp) => {
          if (resp.status === 200 && resp.data.access_token) {
            const dataSendInstance = axios.create({
              headers: {
                Authorization: "Bearer " + resp.data.access_token,
                "x-api-key": ApiInfo.ApiKey,
                "content-Type": "application/json",
              },
            });
            let data = [
              {
                decathlonItemCode: "item2",
                purchaseUnitPrice: null,
                onhandQty: 5000,
                wipOnhandQty: 20,
              },
            ];

            dataSendInstance
              .post(ApiInfo.ApiStock, data)
              .then((res) => {
                if (res.status === 200) {
                  toast.success("Success");
                } else {
                  toast.error("Error to send data ...!!!");
                }
              })
              .catch((error) => {
                console.log(error);
              });

            //alert(resp.data.access_token)
            toast.success("Successfully logged in.");
          } else {
            toast.error("Error to login!!!");
          }
        })
        .catch((error) => {
          console.log(error);
        });

      SetIsLoading(false);
    } catch (error) {
      console.log(error);
      toast.error("Error occurred while processing data");
      SetIsLoading(false);
    }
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
                      disabled
                    />
                  </div>
                </div>
              </div>
              {/* <div className="form-group col-md-3">
            <div className="row">
              <div className="col-md-4 text-right">
                <label className="control-label required">Company :</label>
              </div>
              <div className="col-md-8">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={companyOption}
                      onChange={(e) => {
                        onChange(e.label);

                        setSelectedCompany({
                          label: e.label,
                          value: e.value,
                        });
                      }}
                      value={{
                        value: selectedCompany.value,
                        label: selectedCompany.label,
                      }}
                    />
                  )}
                  name="buyer"
                  control={control}
                />
              </div>
            </div>
          </div> */}

              <div className="form-group col-md-3">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    className="btn btn-success"
                    onClick={() => handleProcess()}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-refresh"> </i> Data Process
                  </button>
                  <button
                    className="btn btn-danger"
                    onClick={resetForm}
                    style={{ borderRadius: "4px" }}
                  >
                    <i className="fa fa-repeat"> </i> Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div>{isLoding ? <LoaderBar /> : null}</div>
        </div>
      </div>
    </>
  );
}
export default DecathlonStock;
