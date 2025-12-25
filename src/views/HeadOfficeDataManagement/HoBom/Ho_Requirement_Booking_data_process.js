import React, { useState, useEffect, useContext } from "react";
import instance from "src/axios/axiosHeader";
import { Controller, useForm } from "react-hook-form";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import Select from "react-select";
import GlobalValue from "src/GlobalValue";
import axios from "axios";
import LoaderBar from "src/reusable/LoaderBar";
import { forEach } from "lodash";

function Ho_Requirement_Booking_data_process() {
  const globalValue = useContext(GlobalValue);
  const [fromDate, setFromDate] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const [isLoding, SetIsLoading] = useState(false);
  useEffect(() => {
    debugger
    var rlength = 9800;
    var limi = 1500
    var loo = Math.ceil(9800/limi);
    for(let  i = 0; i<=loo; i++ ){
           console.log( `value-${i+1}`+ Math.ceil(9800/limi));
    }

    var en = encodeURIComponent('23/4/2024')
    console.log(en);

    getDate();
    loadCompany();
  }, []);

  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${"0"}`)
      .then((res) => setCompanyOption(res.data.res));
  };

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

  const formatDate = (date) => {
    const d = new Date(date);
    const formattedDate = `${d.getDate()}-${(d.getMonth() + 1)
      .toString()
      .padStart(
        2,
        "0"
      )}-${d.getFullYear()} ${d.getHours()}:${d.getMinutes()}:${d.getSeconds()}`;
    return formattedDate;
  };

const chunkArray = (array, chunkSize) => {
  const chunks = [];
  for (let i = 0; i < array.length; i += chunkSize) {
    chunks.push(array.slice(i, i + chunkSize));
  }
  return chunks;
};

const handleChunkedData = async (chunkedData) => {
  debugger
  for (let i = 0; i < chunkedData.length; i++) {
 

    var masterDetails = chunkedData[i];

      try {
  
        const response = await instance.post(
          `BomProcess/Str_Ho_Requirement_booking_Process`,
          JSON.stringify(masterDetails)
        );
  
        if (response.status === 200 && response.data.res === "Success") {
    
          if(i == (chunkedData.length- 1)){
            toast.success("Successfully Processed Data ");
          }
          
        }
       
      } catch (error) {
        console.log(error);
        toast.error("Error occurred while processing data");
      }



}
};

const handleProcess = async () => {
  try {
    debugger;
    SetIsLoading(true);

     const res = await instance.post(`BomProcess/Str_Ho_RequirementSheetMaster_set_date/${globalValue.userid}`);

    if (res.data.res) {
      debugger;

     const SEDateTime = JSON.parse(res.data.res);
       const startDatetime = SEDateTime[0]?.StartDateTime || "";
       const EndDateTime = SEDateTime[0]?.EndDateTime || "";

      // const startDatetime = "10%2F5%2F2024";
      // const EndDateTime = "20%2F5%2F2024";

      const formattedFromDate = startDatetime ? encodeURIComponent(startDatetime) : '';
      const formattedToDate = EndDateTime ? encodeURIComponent(EndDateTime) : '';

     // const url = `http://192.168.2.246:90/api/merchandising/FactoryBOMAPI/GetBomBookingPiInfoForFactoryAPI?FromDate=${'1%2F7%2F2023'}&ToDate=${'31%2F7%2F2023'}`;
     const url = `http://192.168.2.246:90/api/merchandising/FactoryBOMAPI/GetBomBookingPiInfoForFactoryAPI?FromDate=${formattedFromDate}&ToDate=${formattedToDate}`;
      // const url = `http://192.168.2.246:90/api/merchandising/FactoryBOMAPI/GetBomBookingPiInfoForFactoryAPI?FromDate=${startDatetime}&ToDate=${EndDateTime}`;
      const resp = await axios.get(url);

      if (resp.status === 200) {
        const ndata = resp.data;

        if (ndata.length > 0) {
          const chunkedData = chunkArray(ndata, 1);
          await handleChunkedData(chunkedData);
        } else {
          toast.error("No New Data Found ...!!!");
        }
      } else {
        toast.error("Error to Get Data from SCO ...!!!");
      }
    
    
    } else {
      toast.error("Error to Process data...!!!");
    }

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

export default Ho_Requirement_Booking_data_process;
