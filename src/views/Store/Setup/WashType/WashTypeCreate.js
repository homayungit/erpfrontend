import React, { useContext, useState,useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import { useHistory } from "react-router";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";

function WashTypeCreate() {
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
  };
  const globalValue = useContext(GlobalValue);

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [data, setData]= useState([]);
  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });


  const history = useHistory();

  const schema = Yup.object().shape({
    //id: Yup.string(),
    washtypename: Yup.string().required("WashType name is required"),
   remarks: Yup.string()
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  function resetForm(e) {
    e.preventDefault();
    reset();
  }
  const backToList = () => {
    history.goBack();
    reset();
  };

  useEffect(() => {
    loadBuyerOptions();
  }, []);


  const handleChangeSeason = (buyer,season) => {
    setSelectedStyle([]);
   
    // var buyer = buyer;
    // var season = '0';
    instance
      .post(`SendToWash/get_wash_style_by_buyer_season/${
        encodeURIComponent(buyer)}/${
          encodeURIComponent(season)}`)
      .then((res) => setStyleOption(res.data.res));
  };




  const loadBuyerOptions = () => {
    debugger
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };



  const onSubmit = async (newData) => {
    debugger;
if(selectedBuyer.value && selectedStyle.value && selectedSeason.value){
  data.push({
    id : 0,
    buyerId :  selectedBuyer.value,
    buyer: selectedBuyer.label,
    seasonid : selectedSeason.value,
    season : selectedSeason.label,
    styleId:  selectedStyle.value,
    style : selectedStyle.label,

    washtypename: newData.washtypename,
    remarks:  newData.remarks,
    active: 1,
    ssogno : 0,
    userid:globalValue.userid,
    adloginid :globalValue.adloginid
  })
 reset();
}else{
  toast.error("Please selected a buyer and style")
}
    
   
  };

  const handleRowDelete = (deletedData, resolve) => {
    const dataDelete = [...data];
    const index = deletedData.tableData.id;

    dataDelete.splice(index, 1);

    setData([...dataDelete]);
    resolve();
  };

 const postSave =()=>{
 var total = 0;
  data.forEach((elem)=>{

         instance
      .post("WashType/AddUpdateWashType", JSON.stringify(elem))
      .then((res) => {
       
          total = total + 1
          if(data.length == total){
            toast.success("Successfully Saved")
          reset();
          setData([]);
          }
        })
        .catch((error) => console.log(error));
      
      
  })
 }


 
 const handleChangeBuyer = (val) => {
  setSelectedSeason({ label: "", value: 0 });
  setSelectedStyle({ label: "", value: 0 });
  setStyleOption(null);
  instance
    .post(`Common/buyerwiseseason/${
      encodeURIComponent(val)}`)
    .then((res) => setSeasonOption(res.data.res));
};


  var columns = [
    {
      title: "SL No",
      // field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },

   
    {
      title: "Buyer",
      field: "buyer",
    },
    {
      title: "Season",
      field: "season",
    },

    {
      title: "Style",
      field: "style",
    },

    {
      title: "Wash Type",
      field: "washtypename",
    },
    
    {
      title: "Remarks",
      field: "remarks",
    },
      
    
  ];



  return (
    <>
  
    <div>
      <ToastLoad />
      <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row ">
          <div className="col-md-6">
            <div className="form-horizontal">
            <div className="row form-group">
                <label className="col-md-5  control-label required">
               Buyer:
                </label>
                <div className="col-md-7">
                <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={buyerOption}
                        onChange={(e) => {
                       
                         
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });
                         
                        }}
                        value={{
                          value: selectedBuyer.value,
                          label: selectedBuyer.label,
                        }}
                        
                      />
                    )}
                    name="buyerId"
                    control={control}
                    ref={register({ required: true })}
                    // isDisabled={data.length>0}
                  />
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-5  control-label required">
               Season:
                </label>
                <div className="col-md-7">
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
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });
                                handleChangeSeason(selectedBuyer.value, e.value);
                              
                                // loadDataList(
                                //   selectedInvoice.label,
                                //   selectedBuyer.value,
                                //   e.value,
                                //   0
                                // );
                              }}
                              value={{
                                value: selectedSeason.value,
                                label: selectedSeason.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                </div>
              </div>

              <div className="row form-group">
                <label className="col-md-5  control-label required">
                Style:
                </label>
                <div className="col-md-7">
                <Controller
                      control={control}
                      name="styleId"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={styleOption}
                          onChange={(e) => {
                          
                            setSelectedStyle({
                              label: e.label,
                              value: e.value,
                            });
                           
                          }}
                          value={{
                            value: selectedStyle.value,
                            label: selectedStyle.label,
                          }}
                          // isDisabled={data.length>0 && true}
                        />
                      )}
                      ref={register}
                    />
                
                </div>
              </div>



              <div className="row form-group">
                <label className="col-md-5  control-label required">
                WashType Name:
                </label>
                <div className="col-md-7">
                  <input
                    type="text"
                    style={inputStyle}
                    name="washtypename"
                    placeholder="Enter WashType Name"
                    ref={register}
                  />
                  {errors.washtypename && (
                    <span style={{ color: "hotpink" }}>
                      {errors.washtypename.message}
                    </span>
                  )}
                </div>
              </div>
              <div className="row form-group">
                <label className="col-md-5  control-label">
                Remarks:
                </label>
                <div className="col-md-7 ">
                  <input
                    type="text"
                    style={inputStyle}
                    name="remarks"
                    placeholder="Enter Remarks"
                    ref={register}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="row form-group">
          <div className="col-lg-6">
            <ul className="list-inline m-0 pull-right">
              <li className="list-inline-item">
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                >
                  <i className="fa fa-floppy-o"></i> Add To List
                </button>
              </li>
              <li className="list-inline-item">
                <button
                  type="reset"
                  onClick={resetForm}
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="Reset"
                  title="Reset"
                >
                  <i className="fa fa-repeat"> </i> Reset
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
      </form>

      

    </div>
    {data.length > 0  && (
        <div>


          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                columns={columns}
                title={"Wash Type List"}
               
                icons={tableIcons}
                data={data}
               
                localization={{
                  toolbar: {
                    exportCSVName: "Export Excel",
                    exportPDFName: "Export PDF",
                  },
                }}
                options={{
                  selection: false,
                  filtering: false,
                  exportButton: false,
                  exportAllData: false,
                  paging: false,
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    fontSize: "11px",
                    textTransform: "uppercase",
                  },
                  rowStyle: {
                    transition: "all 300000ms ease 0s",
                    backgroundColor: "white",
                    color: "black",
                    opacity: "6.2 !important",
                  },
                  

                  maxBodyHeight: 500,
                  actionsColumnIndex: -1,
                  addRowPosition: "last",
                }}
                editable={{
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                        handleRowDelete(deleteData, resolve);
                        resolve();
                      }, 700);
                    }),
                }}
              />
            </Grid>
          </Grid>

          <div className="card">
            <div
              className="card-body"
              style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
            >
              <div className="form-row">
                <div className="form-group col-md-12">
                  <div className="pull-right" style={{ marginRight: "1.5em" }}>
                    <button
                      className="btn btn-primary"
                    
                       onClick={postSave}
                      disabled={data.length == 0}
                    >
                      {" "}
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default WashTypeCreate;
