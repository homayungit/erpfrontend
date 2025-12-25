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

function Ho_Booking_data_process() {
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

//   const handleProcess = async () => {
//     debugger;
//     const getDataBySetcode = { ...globalValue };
//     SetIsLoading(true);
//     await instance
//       .post(`sample/ho_bom_data_process_set_date/${globalValue.userid}`)
//       .then(async (res) => {
//         if (res.data.res) {
//           debugger
//           var SEDateTime = JSON.parse(res.data.res);
//           var startDatetime = SEDateTime[0].StartDateTime
//             ? SEDateTime[0].StartDateTime
//             : "";
//           var EndDateTime = SEDateTime[0].EndDateTime
//             ? SEDateTime[0].EndDateTime
//             : "";
//           // const formattedFromDate =
//           // encodeURIComponent(startDatetime == "" ? startDatetime : formatDate(startDatetime));
//           // const formattedToDate =
//           // encodeURIComponent(EndDateTime == "" ? EndDateTime : formatDate(EndDateTime));

//           const formattedFromDate =
//           startDatetime ?  encodeURIComponent(startDatetime) : '';
//           const formattedToDate =
//           EndDateTime  ? encodeURIComponent(EndDateTime):'';
        
//           const url =  
//           "http://192.168.2.246:90/api/merchandising/FactoryBOMAPI/GetBOMInfoForFactoryAPI?FromDate=1%2F1%2F2024" +
//           "&ToDate=" +
//           formattedToDate

// // if(startDatetime){
// //    url =
// //   "http://192.168.2.246:90/api/merchandising/FactoryBOMAPI/GetBOMInfoForFactoryAPI?FromDate=" +
// //   formattedFromDate +
// //   "&ToDate=" +
// //   formattedToDate;
// // }else{
// //    url =
// //   "http://192.168.2.246:90/api/merchandising/FactoryBOMAPI/GetBOMInfoForFactoryAPI?FromDate=ToDate="
 
// // }
      

//           // const url =
//           // "http://192.168.2.246:90/api/merchandising/FactoryBOMAPI/GetBOMInfoForFactoryAPI?FromDate=1%2F4%2F2024&ToDate=5%2F4%2F2024";

//           await axios
//             .get(url)
//             .then((resp) => {
//               console.log(resp);
//               console.log(resp);
//               if (resp.status === 200) {
//                 var RespData = resp.data;
//                 // var ndata = RespData.slice(0,1500)
//                 var ndata = RespData;
//                 console.log(ndata);
//                 var BomData = [];
//                 var styleDetailsData = [];
//                 var sizeData = [];
//                 var additionalInfoData = [];
//                 var documentsData = [];
//                 var buyerCommentsData = [];
//                 var bomlengthcalculate = [{fromdata:0, todata:1000},{fromdata:1000, todata:2000},{fromdata:2000, todata:3000},{fromdata:3000, todata:4000},]

               
//                 console.log(BomData);

                
//                  if(ndata.length > 0) {
                

//                     var mainData = {};
//                     mainData.id = 1;
//                     // mainData.bomData =  [{id:0},{id:1},{id:2}];
//                     mainData.bomData =  ndata;
//                   // resp.data;
                 
//                       instance
//                     .post(
//                       `RequirementSheet/Ho_BOM_Row_Data_Process`, 
//                        JSON.stringify(mainData)
//                     )
//                     .then((res) => {
//                       if (res.status === 200 && res.data.res === "Success") {
//                         toast.success("Successfully Processed Data ");
//                         SetIsLoading(false);
//                       } else {
//                         SetIsLoading(false);
//                         toast.error("Error to send data Snowtex ERP");
//                       }
//                     })
//                     .catch((error) => {
//                       console.log(error);
//                     });


//                  }
                  
//                   else {
//                   SetIsLoading(false);
//                   toast.error("No New Data Found ...!!!");
//                 }
//               } else {
//                 SetIsLoading(false);
//                 toast.error("Error to Get Data from SCO ...!!!");
//               }
//             })
//             .catch((error) => {
//               console.log(error);
//               SetIsLoading(false);
//             });
//         } else {
//           toast.error("Error to Process data...!!!");
//         }
//      });
//   };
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

    for (let j = 0; j < masterDetails.length; j++) { 
    const mainData = {
      id: 1,
      bomid: masterDetails[j].bomId,
      bom_ref: masterDetails[j].bomRef,
      buyerid: masterDetails[j].buyerId,
      buyer: masterDetails[j].buyer,
      brandid: masterDetails[j].brandId,
      brand: masterDetails[j].brand,
      yearid: masterDetails[j].yearId,
      year: masterDetails[j].year,
      seasonid: masterDetails[j].seasonId,
      season: masterDetails[j].season,
      createdon: masterDetails[j].createdOn,
      createdby: masterDetails[j].createdBy,
      lastModifiedon: masterDetails[j].lastModifiedOn,
      lastModifiedby: masterDetails[j].lastModifiedBy,
      bomData: masterDetails[j].details
    };

    try {
      // const  response = [];
      const response = await instance.post(
        `BomProcess/Ho_BOM_Row_Process_Master_Details`,
        JSON.stringify(mainData)
      );

      if (response.data.res === "Success") {
    
        if(i == (chunkedData.length- 1) && j==(masterDetails.length-1)){
          toast.success("Successfully Processed Data ");
        }
        
      } 
      // else {
      //   toast.error("Error to send data Snowtex ERP");
      // }
    } catch (error) {
      console.log(error);
      toast.error("Error occurred while processing data");
    }
  }
}
};

const handleProcess = async () => {
  try {
    debugger;
    SetIsLoading(true);

    const res = await instance.post(`BomProcess/ho_booking_data_process_set_date/${globalValue.userid}`);

    if (res.data.res) {
      debugger;
      const SEDateTime = JSON.parse(res.data.res);
      const startDatetime = SEDateTime[0]?.StartDateTime || "";
      const EndDateTime = SEDateTime[0]?.EndDateTime || "";

      const formattedFromDate = startDatetime ? encodeURIComponent(startDatetime) : '';
      const formattedToDate = EndDateTime ? encodeURIComponent(EndDateTime) : '';

     // const url = `http://192.168.2.246:90/api/merchandising/FactoryBOMAPI/GetBOMInfoForFactoryAPI?FromDate=${formattedFromDate}&ToDate=${formattedToDate}`;
     const url = `http://192.168.2.246:90/api/merchandising/FactoryBOMAPI/GetBookingInfoForFactoryAPI?FromDate=${formattedFromDate}&ToDate=${formattedToDate}`;
      const resp = await axios.get(url);

      if (resp.status === 200) {
        const ndata = resp.data;

        if (ndata.length > 0) {
          const chunkedData = chunkArray(ndata, 20);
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

export default Ho_Booking_data_process;
