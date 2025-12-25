import React, { useState, useEffect ,useContext} from "react";
import instance from "src/axios/axiosHeader";
import { useForm } from "react-hook-form";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import GlobalValue from "src/GlobalValue";
import axios from "axios";
import LoaderBar from "src/reusable/LoaderBar";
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

  const [isLoding, SetIsLoading]=useState(false)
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
  const formatDate = (date) => {
    const d = new Date(date);
    const formattedDate = `${d.getDate()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getFullYear()} ${d.getHours()}:${d.getMinutes()}:${d.getSeconds()}`;
    return formattedDate;
  };
  const handleProcess = async() => {
    debugger
    const getDataBySetcode = {  ...globalValue };
    SetIsLoading(true);
    await instance
    .post(`head_office/ho_style_data_process_set_date/${
      encodeURIComponent(globalValue.userid)}`)
    .then(async(res) => {
        if (res.data.res) {
            var SEDateTime=JSON.parse(res.data.res);
            var startDatetime=SEDateTime[0].StartDateTime?SEDateTime[0].StartDateTime:'';
            var EndDateTime=SEDateTime[0].EndDateTime?SEDateTime[0].EndDateTime:'';
          //  console.log(startDatetime,EndDateTime,"http://192.168.2.246:86/api/merchandising/factoryapi/GetSampleStyleListForFactory?FromDate="+startDatetime+"&ToDate="+EndDateTime);
            const formattedFromDate = startDatetime==""?startDatetime:formatDate(startDatetime);
            const formattedToDate = EndDateTime==""?EndDateTime:formatDate(EndDateTime);

           const url = "http://192.168.2.246:90/api/merchandising/FactoryAPI/GetSampleStyleListForFactory?FromDate="+formattedFromDate+"&ToDate="+formattedToDate;
    //const url="http://192.168.2.246:90/api/merchandising/FactoryAPI/GetSampleStyleListForFactory?FromDate=27-05-2024%2016:22:41&ToDate=28-05-2024%2016:27:46"
         await   axios.get(url) .then((resp) => {
              if (resp.status === 200 ) {
                var RespData=resp.data;
                // JSON.parse(resp.data.res);
                var styleData=[];
                var SizeData=[];
                var styleDetailsData=[];
                var additionalInfoData=[];


                RespData.forEach(element => {
                  let style = { ...element };
                  if(style.size_details){
                    style.size_details.forEach(elementSize => {
                      SizeData.push(elementSize);
                    });
                  }
                  if(style.style_Details){
                    style.style_Details.forEach(elem => {
                      let styleDetails = { ...elem };
                      if(styleDetails.additional_Info_Details){
                     //   additionalInfoData.push(styleDetails.additional_Info_Details);
                        styleDetails.additional_Info_Details.forEach(elementAddiInfo => {
                          additionalInfoData.push(elementAddiInfo);
                        });

                      }
                      delete styleDetails.additional_Info_Details;
                      styleDetailsData.push(styleDetails);
                   });
                  }
                 
                  delete style.size_details;
                  delete style.style_Details;
                  styleData.push(style);

              });

            //console.log(JSON.stringify(styleData));
             //  console.log(JSON.stringify(SizeData));
               // console.log(JSON.stringify(styleDetailsData));

               var mainData={};
               mainData.styleData=styleData;
               mainData.sizeData=SizeData;
               mainData.styleDetailsData=styleDetailsData;
               mainData.additionalInfoData=additionalInfoData;
             //  console.log(JSON.stringify(mainData));
                instance
                .post(`head_office/HO_Style_Data_Process`,JSON.stringify(mainData))
                .then((res) => {
                  if (res.status === 200 && res.data.res==="Success") {
                    toast.success("Successfully Processed Data ");
                    SetIsLoading(false);
                  } else {
                    SetIsLoading(false);
                    toast.error("Error to send data Snowtex ERP");
                  }
                })
                .catch((error) => {
                  console.log(error);
                });
               
              } else {
                SetIsLoading(false);
                toast.error("Error to Get Data from SCO ...!!!");
              }
            })
            .catch((error) => {
              console.log(error);
              SetIsLoading(false);
            });

        }else{
            toast.error("Error to Process data...!!!");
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
          <div>
          {isLoding? (
            <LoaderBar />
      ) : null}

          </div>
        </div>
      </div>
    </>
  )
}

export default Ho_data_process