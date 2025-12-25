import React, { useState, useEffect ,useContext} from "react";
import instance from "src/axios/axiosHeader";
import {Controller, useForm } from "react-hook-form";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import Select from "react-select";
import GlobalValue from "src/GlobalValue";
import axios from "axios";
import LoaderBar from "src/reusable/LoaderBar";
function Ho_smp_requisition_data_process() {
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

  const [isLoding, SetIsLoading]=useState(false)
  useEffect(() => {
    getDate();
    loadCompany();
  }, []);
  const loadCompany = () => {
    instance
      .post(`Common/get_poly_company/${
        encodeURIComponent("0")}`)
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
    const formattedDate = `${d.getDate()}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getFullYear()} ${d.getHours()}:${d.getMinutes()}:${d.getSeconds()}`;
    return formattedDate;
  };
  const handleProcess = async() => {
    if(selectedCompany.label){
      var company = selectedCompany.label
    const getDataBySetcode = {  ...globalValue };
    SetIsLoading(true);
    await instance
    .post(`sample/ho_requisition_data_process_set_date/${
      encodeURIComponent(globalValue.userid)}/${
        encodeURIComponent(company)}`)
    .then(async(res) => {
        if (res.data.res) {

            var SEDateTime=JSON.parse(res.data.res);
            var startDatetime=SEDateTime[0].StartDateTime?SEDateTime[0].StartDateTime:'';
            var EndDateTime=SEDateTime[0].EndDateTime?SEDateTime[0].EndDateTime:'';
          const formattedFromDate = startDatetime==""?startDatetime:formatDate(startDatetime);
            const formattedToDate = EndDateTime==""?EndDateTime:formatDate(EndDateTime);

            const url = "http://192.168.2.246:90/api/merchandising/FactoryAPI/GetSampleReqMasterListForFactory?FromDate="+formattedFromDate+"&ToDate="+formattedToDate+"&CompanyName="+company;
         await   axios.get(url) .then((resp) => {
              if (resp.status === 200 ) {
                var RespData=resp.data;
                var requisitionData=[];
                var styleDetailsData=[];
                var sizeData=[];
                var additionalInfoData=[];
                var documentsData =[];
                var buyerCommentsData =[];
                

if(RespData.length>0){

debugger
                RespData.forEach(element => {

                  let requisition = { ...element };
                  
                  let documents =  requisition.documentDetails ;

                  if(documents.length>0){
                 
                      documents.forEach(elementDoc => {
                        documentsData.push(elementDoc);                       
                      });
                    
                  }
                


                   if(requisition.styleDetails){

                    requisition.styleDetails.forEach(elementStyle => {
                    
                    
                     if(elementStyle.sizeDetails.length>0){
                      elementStyle.sizeDetails.forEach(elementSize => {
                        sizeData.push(elementSize);                       
                      });
                     }
                     if(elementStyle.additionalInformationOption.length>0){
                      elementStyle.additionalInformationOption.forEach(elementAddition => {
                        additionalInfoData.push(elementAddition);                       
                      });
                     }

                     var stdt = elementStyle
                     delete stdt.sizeDetails;
                     delete stdt.additionalInformationOption;
                     styleDetailsData.push(stdt);

                    });
                  }

              
                  delete requisition.styleDetails;
                  delete requisition.documentDetails;
                
                  requisitionData.push(requisition);
                  // documentsData.push(documents);
               
              });

              debugger
              console.log("Requisition"+ requisitionData);
              console.log("Style"+ styleDetailsData);
              console.log("Size"+ sizeData);
              console.log("Additional"+ additionalInfoData);
              console.log("Documents"+ documentsData);

           var mainData={};
           mainData.requisitionData=requisitionData;
           mainData.styleDetailsData=styleDetailsData;
           mainData.sizeData=sizeData;
           mainData.additionalInfoData=additionalInfoData;
           mainData.documentsData=documentsData;
           mainData.buyerCommentsData=[];
            instance
            .post(`sample/HO_Requisition_Data_Process`,JSON.stringify(mainData))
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
           


            }else{
              SetIsLoading(false);
                toast.error("No New Data Found ...!!!");
            }

                
             
             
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
  }else{
    toast.error("Please Select a Company")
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
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">
                     Company :
                  </label>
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

export default Ho_smp_requisition_data_process