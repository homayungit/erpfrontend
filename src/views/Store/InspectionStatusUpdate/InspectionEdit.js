import React, { useContext, useEffect, useState } from "react";
import { useForm,Controller } from "react-hook-form";
import Select from "react-select";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import moment from "moment";
import { useHistory, useParams } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import Grid from "@material-ui/core/Grid";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { Button, Modal } from "react-bootstrap";

function GrnEdit() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const backToList = () => {
    history.goBack();
    reset();
  };
  const { Id } = useParams();

  var initialValue = {
    invoiceNumber: "",
    consignmentNumber: "",
    challanNumber: "",
     lcNumber: "",   
  };

 
  const [problemList, setProblemList] = useState([]);
  const [problemList1, setProblemList1] = useState([]);
  const [problemList2, setProblemList2] = useState([]);
  const [data, setData] = useState([]);
  const [initialData, setInitialData] = useState(initialValue);

const [machineName, setMachineName] = useState(null);
const [machineNo, setMachineNo] = useState(null);


const [storeData,setStoreData]=useState([]);
const [selectedStore, setSelectedStore] = useState({
  label: "",
  value: "",
});
const [rackData,setRackData]=useState([]);
const [selectedRack, setSelectedRack] = useState({
  label: "",
  value: "",
});
const [invoiceData, setInvoiceData] = useState([]);
const [userList, setUserList] = useState([]);
const [selectedUser, setSelectedUser] = useState({
  label: "",
  value: "",
});

const [machineList, setMachineList] = useState([]);
const [selectedMachine, setSelectedMachine] = useState({
  label: "",
  value: "",
});

const [
  machineModalSetup,
  setMachineModalSetup,
] = useState(false);

  useEffect(() => {

    getDate();
    ger_inspection_problem_list();
    loadInvoiceData();
    loadUserOptions();
    loadMachine();
  }, [Id]);

  const loadMachine = () => {
    
    return instance
      .post(`Grn/get_inspection_machine`)
      .then((res) => setMachineList(res.data.res));
  };


  const loadUserOptions = (id) => {
    console.log(id);
   var  username = (id == undefined?'0':id);
    //debugger;
    return instance
      .post(`Grn/get_all_user_for_inspection/${encodeURIComponent(username)}`)
      .then((res) => setUserList(res.data.res));
  };

  const loadInvoiceData = ()=>{
    debugger
    setInvoiceData([]);    
      instance
      .post(`Grn/get_inspection_details/${
        encodeURIComponent(Id)}`)
        .then((res) => {
          var result = JSON.parse(res.data.res);
          //  setSelectedUser({label:result[0].inspectionBy,value:result[0].userid}) 
          setInvoiceData(result[0]);
          console.log(invoiceData);
          selectedUser.label= result[0].inspectionBy;
          selectedUser.value= result[0].userid;   
          setSelectedMachine({label:result[0].machine, value:result[0].machineid}) 
              
        });    
  }

  const ger_inspection_problem_list = async () => {
    var  list1 = [];
    var list2 = []
     debugger
    return instance.post(`Grn/ger_inspection_problem_list/${
      encodeURIComponent(0)}/${
        encodeURIComponent(Id)}`).then((res) => {  
      var result = JSON.parse(res.data.res);
      setProblemList(result);
      
      result.map((element, idx) => {
        if(element.id % 3 == 1){
          list1.push(element)
        }
        else {
          list2.push(element)
        }
       })
      setProblemList1(list1);
      setProblemList2(list2);

      console.log(problemList1)
      console.log(problemList2)
    });


  };



  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
   
  };


const onInputChangeMaster = e => {

  setInvoiceData({ ...invoiceData, [e.target.name]: e.target.value });

};



  const schema = Yup.object().shape({
    id: Yup.string(),
    storename: Yup.string().required("Store name is required"),
    storetypeid:Yup.string(),
    remarks: Yup.string()
  });

  const { register,control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });
 

  const resetForm = (e) => {
   setInitialData({invoiceNumber: "",
   consignmentNumber: "",
   challanNumber: "",
    lcNumber: "",  });
 
  };


  var columns = [
    { title: "id", field: "id", hidden: true },
    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    
    {
      title: "Model",
      field: "category",
    },

    {
      title: "PDM / Item Code",
      field: "itemCode",
    },

    {
      title: "Fabric Colour",
      field: "color",
    },

    {
      title: "Description",
      field: "itemDetails",
    },
    {
      title: "Order Qty",
      field: "orderQty",
    },

    {
      title: "Previous Received",
      field: "previousReceived",
    },

   

    {
      title: "Required Qty",
      field: "requiredQty",
    },
    {
      title: "INV Unit Qty",
      field: "invUnitQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.invUnitQty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {
              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.invUnitQty = parseInt(e.target.value);  
                  element.rcvUnitQty = parseInt(e.target.value);               
                }
              });
              setData((data) => [...data])

            }}
          />
        );
      },

    },
   
    {
      title: "RCV Unit Qty",
      field: "rcvUnitQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.rcvUnitQty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {

              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.rcvUnitQty = parseInt(e.target.value);                
                }
              });
              setData((data) => [...data])

            }}
          />
        );
      },


    },
    {
      title: "INV Roll Qty",
      field: "invRollQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.invRollQty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {

              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.invRollQty = parseInt(e.target.value);    
                  element.rcvRollQty = parseInt(e.target.value);                
                }
              });
              setData((data) => [...data])


            }}
          />
        );
      },
    },
    {
      title: "RCV Roll Qt",
      field: "rcvRollQty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.rcvRollQty}
            min="0"
            step="1"
            max="100"
            onChange={(e) => {

              data.forEach((element) => {
                if (element.tableData.id === props.tableData.id) {
                  element.rcvRollQty = parseInt(e.target.value);                
                }
              });
              setData((data) => [...data])


            }}
          />
        );
      },
    },
    {
      title: "S / E",
      field: "se",
    },
   

    {
      title: "STORE",
      field: "storeid",
      render: (props, olddata) => {
        //debugger
        return (
          <Controller
            control={control}
            name="styleId"
            render={({ onChange, value, label, name, ref }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                options={storeData ? storeData : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedStore({
                      label: val.label,
                      value: val.value,
                    }),
                    (props.storeid = val.value),
                    (props.store = val.label)
                  )
                }
                value={{
                  //  label: selectedStore.label,
                  //  value: selectedStore.value,
                  label: props.store,
                  value: props.storeid,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },

    {
      title: "RACK",
      field: "rackid",
      render: (props, olddata) => {
        //debugger
        return (
          <Controller
            control={control}
            name="styleId"
            render={({ onChange, value, label, name, ref }) => (
              <Select
                classNamePrefix="select"
                cacheOptions
                defaultOptions
                styles={{
                  menu: (provided) => ({
                    ...provided,
                    zIndex: 9999,
                    backgroundColor: "white",
                    color: "black",
                  }),
                }}
                getOptionLabel={(e) => e.label}
                getOptionValue={(e) => e.value}
                options={rackData ? rackData : []}
                onChange={(val) =>
                  onChange(
                    (val.value, val.label),
                    setSelectedRack({
                      label: val.label,
                      value: val.value,
                    }),
                     (props.rack = val.label),
                     (props.rackid = val.value)
                     
                  )
                }
                value={{
                  //  label: selectedRack.label,
                  //  value: selectedRack.value,
                  label: props.rack,
                  value: props.rackid,
                }}
                //isDisabled
              />
            )}
            rules={{ required: "Please Select" }}
          />
        );
      },
    },
    {
      title: "BIN NO",
      field: "binno",
      render: (props, olddata) => {
        //debugger
        return (
          <input
          type="text"
          style={inputStyle}
          defaultValue={props.binno}
          onChange={(e) => {
            if (
              e.target.value == "" ||
              e.target.value == "undefined" ||
              e.target.value == undefined
            ) {
              var value = 0;
            } else {
              value = e.target.value;
            }
            props.binno = value;
          }}
        />
        )
      },
    },

    {
      title: "LOCATION",
      field: "location",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.location}
            onChange={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              props.location = value;
            }}
          />
        );
      },
    },

    {
      title: "Note",
      field: "note",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.Location}
            onChange={(e) => {
              if (
                e.target.value == "" ||
                e.target.value == "undefined" ||
                e.target.value == undefined
              ) {
                var value = 0;
              } else {
                value = e.target.value;
              }
              props.note = value;
            }}
          />
        );
      },
    },

  //   {
  //     title: "Action",
  //       width: "150px",
  //       grow: 5,
  //     left: true,
  //     render: (row) => (
  //         <ul className="list-inline m-0">
  //             <li className="list-inline-item">
  //                 <button className="btn btn-secondary btn-lg btn-md rounded "
                      
  //                   type="button" data-toggle="tooltip" data-placement="top" title="Edit">
  //                     <i className="glyphicon glyphicon-plus"></i> Add
                    
  //              </button>
              
  //             </li>
  //         </ul>
  //     ),
  //     grow: 3,
  // },

  ];


  const postMachine = () => {
    //debugger;
    const masterData = {};
    masterData.id = 0;
    masterData.machinename = machineName;
    masterData.machineno = machineNo;
    masterData.companyid = 0;
    masterData.active = 1;
    masterData.remarks = '';
    var machine = masterData.machinename
     

    const master = { ...masterData, ...globalValue };
    console.log(master);

    if (
     masterData.machineName != ''
    ) {
      instance
        .post("Grn/Str_InspectionMachine_Insert", JSON.stringify(master))
        .then((response) => {
          var resl = response.data.res;
          if (resl) {
            if (parseInt(resl)) {
              loadMachine();
              setSelectedMachine({
                label: machine,
                value: parseInt(resl),
              });
              // changeMeasurement(MeasurementLabel);
               setMachineName(null);
               setMachineNo(null);
              toast.success(`Successfully Saved!!!`);

              setTimeout(function () {
                setMachineModalSetup(false);
              }, 1000);
            } else {
              toast.error(`Data Already Exists!!!`);
              //toast.error(resl);
            }
          } else {
            toast.error("Error Found!!!");
          }
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please Enter All Required Fields!!!");
    }
  };


  const postAllData = async (masterData) => {
  
    if (invoiceData.ActualLength && invoiceData.ActualWidth && selectedUser.value && selectedMachine.value) {
    
        instance
          .post("Grn/Str_Store_Inspection_Master_Insert", 
          JSON.stringify({
            id: invoiceData.inspectionId,
            inspectionedby: selectedUser.value,
            grnrollid: Id,
            inspectionstatus: "Pass", 
            actuallength: invoiceData.ActualLength,
            actualwidth : invoiceData.ActualWidth,  
            machineId   : selectedMachine.value,               
            active: 1,
            ssogno: 0,
            comments: "",                        
            userid: globalValue.userid,
            adloginid: globalValue.adloginid,
          })
          
          )

          .then((res) => {
            var masterId = res.data.res;

            if (parseInt(masterId) > 0) {
              problemList.forEach((data) => {
                // if (data.tableData.checked) {
                  console.log(data);
                  instance
                    .post(
                      "Grn/Str_Store_Inspection_Details_Insert",
                      JSON.stringify({
                        id: data.problemid,
                        inspectionmasterid: masterId,
                        problemid: data.id,
                        problemcount: data.problemValue,                        
                        active: 1,
                        ssogno: 0,
                        comments: "",                        
                        userid: globalValue.userid,
                        adloginid: globalValue.adloginid,
                      })
                    )
                    .then((res) => {
                      //toast.success(`Successfully Saved Details!!!`)
                    });
                // }
              });

              toast.success(`Successfully Saved`);
              setTimeout(function () {
                // resetForm();
                // backToList();
                window.close()
              }, 1000);
            } else {
              setTimeout(function () {
                toast.error(`Data not saved!!!`);
              }, 1000);
            }
          });
      
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
    }

  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    color : "black",
  };

  return (
    <>
    <ToastLoad />
    <div className="card">
      <div>
      <div className="card-body" style={{ backgroundColor: "#D3ECA7", paddingTop: "5px" }}>
                    <div className="form-row pt-2">
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Buyer:</label>
                                </div>
                                <div className="col-md-8">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="buyer"
                         value={invoiceData.buyer == undefined ? "" : invoiceData.buyer}
                       
                        ref={register({ required: true })}
                      />
                    </div>
                            </div>
                        </div>
                      
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Season:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="buyer"
                        value={invoiceData.season == undefined ? "" : invoiceData.season}
                       
                        ref={register({ required: true })}
                      />
                                </div>
                            </div>
                        </div>
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Style:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="buyer"
                        value={invoiceData.style == undefined ? "" : invoiceData.style}
                       
                        ref={register({ required: true })}
                      />
                                </div>
                            </div>
                        </div>

                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">PO:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="buyer"
                        value={invoiceData.po == undefined ? "" : invoiceData.po}
                       
                        ref={register({ required: true })}
                      />
                                </div>
                            </div>
                        </div>
                        
                       
                       
                       
                    </div>
                </div>

        <div
          className="card-body"
          style={{ backgroundColor: "#D3ECA7", paddingTop: "5px" }}
        >
        
         

        <div className="form-row pt-2">
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Received Date:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                                readOnly
                      type="text"
                      style={inputStyle}
                      name="receiveDate"
                      id="receiveDate"
                      value={invoiceData.ReceivedDate == undefined ? "" : invoiceData.ReceivedDate}
                      // defaultValue={receiveDate}                    
                      // onChange={(e) => {
                      //   setReceiveDate(e.target.value);
                       
                      // }}
                      ref={register}
                    />
                    </div>
                            </div>
                        </div>
                      
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Invoice No:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="invoiceNumber"
                        value={invoiceData.InvoiceNo == undefined ? "" : invoiceData.InvoiceNo}
                        // onChange={onChangeInvoice}
                        ref={register({ required: true })}
                      />
                                </div>
                            </div>
                        </div>
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Invoice Date:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                                readOnly
                      type="text"
                      style={inputStyle}
                      name="invoiceDate"
                      id="invoiceDate"
                      value={invoiceData.InvoiceDate == undefined ? "" : invoiceData.InvoiceDate}
                     
                      ref={register}
                    />


                                </div>
                            </div>
                        </div>

                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Consignment No:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="consignmentNumber"
      
                        value={invoiceData.ConsignmentNo == undefined ? "" : invoiceData.ConsignmentNo}
                        ref={register({ required: true })}
                      />
                                </div>
                            </div>
                        </div>
                        
                       
                       
                       
                    </div>

                    <div className="form-row pt-2">

                    <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Challan No:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="challanNumber"
                        value={invoiceData.ChallanNo == undefined ? "" : invoiceData.ChallanNo}
                       
                        ref={register({ required: true })}
                      />
                                </div>
                            </div>
                        </div>

                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">L / C No:</label>
                                </div>
                                <div className="col-md-8">
                      <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="lcNumber"
                        value={invoiceData.LcNo == undefined ? "" : invoiceData.LcNo}
                       
                        ref={register({ required: true })}
                      />
                    </div>
                            </div>
                        </div>

                       
                      
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Item:</label>
                                </div>
                                <div className="col-lg-8">
                    <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="lcNumber"
                        value={invoiceData.item == undefined ? "" : invoiceData.item}
                       

                        ref={register({ required: true })}
                      />
                </div>
                            </div>
                        </div>
                        <div className="form-group pull-right col-md-3">
              <div className="row">
                <div className="col-lg-4 text-right">
                  <label className="control-label">Supplier:</label>
                </div>
                <div className="col-lg-8">
                <input
                        readOnly
                        type="text"
                        style={inputStyle}
                        name="lcNumber"
                        value={invoiceData.supplier == undefined ? "" : invoiceData.supplier}                     
                        ref={register({ required: true })}
                      />
                </div>
              </div>
            </div>

                       
                        
                       
                       
                       
                    </div>
                   
        </div>
        <div className="card-body" style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}>
                    <div className="form-row pt-2">
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Actual Length:</label>
                                </div>
                                <div className="col-md-8">
                      <input
                        
                        type="text"
                        style={inputStyle}
                        name="ActualLength"
                        value={invoiceData.ActualLength == undefined ? "" : invoiceData.ActualLength}
                       onChange={onInputChangeMaster}
                        ref={register({ required: true })}
                      />
                    </div>
                            </div>
                        </div>
                      
                        <div className="form-group col-md-3">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label required">Actual Width:</label>
                                </div>
                                <div className="col-md-8">
                                <input
                        
                        type="text"
                        style={inputStyle}
                        name="ActualWidth"
                        value={invoiceData.ActualWidth == undefined ? "" : invoiceData.ActualWidth}
                        onChange={onInputChangeMaster}
                        ref={register({ required: true })}
                      />
                                </div>
                            </div>
                        </div>
                        <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label pull-right required">
                        Inspectioned By:
                      </label>
                    </div>

                    {/* <div className="col-lg-8 ">
                      <Controller
                        control={control}
                        name="id"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            defaultValue={{
                              label: selectedUser.label,
                              value: selectedUser.value,
                            }}
                            
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                                width: 400,
                              }),
                            }}
                            getOptionLabel={(e) => e.username}
                            getOptionValue={(e) => e.id}
                            
                            options={userList ? userList : []}
                            onInputChange={(val) => {
                              if (typeof val === "string") {
                                loadUserOptions(val);
                                
                              }
                            }}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedUser({
                                  label: val.username,
                                  value: val.id,
                                }),
                             
                              )
                            }
                            value={{
                              label: selectedUser.label,
                              value: selectedUser.value,
                            }}

                          />
                        )}
                      />
                    </div> */}

<div className="col-lg-7">
                      <Controller
                        control={control}
                        name="styleId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            classNamePrefix="select"
                            cacheOptions
                            defaultOptions
                            defaultValue={{
                              label: selectedUser.label,
                              value: selectedUser.value,
                            }}

                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            getOptionLabel={(e) => e.label}
                            getOptionValue={(e) => e.value}
                            options={userList ? userList : []}
                            onChange={(val) =>
                              onChange(
                                (val.value, val.label),
                                setSelectedUser({
                                  label: val.label,
                                  value: val.value,
                                  
                                })
                              )
                            }
                            onInputChange={(e, value) => {
                    
                              if (value !== "") {
                                loadUserOptions(e);
                              }
                            }}
                            value={{
                              label: selectedUser.label,
                              value: selectedUser.value,
                            }}
                          />
                        )}
                        rules={{ required: "Please Select" }}
                      />
                    </div>

                  </div>
                </div>

                <div className="form-group col-md-3">
                    <div className="row">
                      <div className="col-lg-4 text-right">
                        <label className="control-label required">
                          Machine:
                        </label>
                      </div>
                      <div className=" row col-lg-8">
                        <div className="col-lg-9">

                   
                        <Controller
                          control={control}
                          name="po"
                          render={({ onChange, value, label, name, ref }) => (
                            <Select
                              cacheOptions
                              defaultOptions
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              getOptionLabel={(e) => e.label}
                              getOptionValue={(e) => e.value}
                              options={
                                machineList
                                  ? machineList
                                  : []
                              }
                              onChange={(val) =>
                                onChange(
                                  (val.value, val.label),
                                  setSelectedMachine({
                                    label: val.label,
                                    value: val.value,
                                  }),
                                  // changeMeasurement(val.label)
                                )
                              }
                              value={{
                                label: selectedMachine.label,
                                value: selectedMachine.value,
                              }}
                            />
                          )}
                          rules={{ required: "Please Select" }}
                        />
                             </div>
                       <div style={{paddingLeft:"0px", marginLeft:"-15PX"}} className="col-lg-3">  
                        <button
                          className="btn btn-info"
                          onClick={(e) => {
                             setMachineModalSetup(true);
                          }}
                        >
                          {" "}
                          <i className="fa fa-plus"></i>
                        </button>
                        </div>
                      </div>

                     
                    </div>
                  </div>

                       
                    </div>
                    {/* <div className="form-row pt-2">                     
                        <div className="form-group col-md-12">
          <div className="pull-right" style={{ marginRight: "1.5em" }}>
           
            <button className="btn btn-danger" onClick={resetForm}>
              <i className="fa fa-repeat"> </i> Reset
            </button>
            <button
              type="button"
              className="btn btn-info"
              onClick={backToList}
              data-toggle="tooltip"
              data-placement="Back"
              title="Close"
            >
              <i className="fa fa-arrow-left"> </i> Back
            </button>
          </div>
        </div>
  
                       
                    </div> */}
                </div>
      </div>
    </div>
    {/* <div> */}
    <div style={{backgroundColor:"#a3a3c2", color:"#ffffff", fontWeight:"bold"}} className="form-group row">
    {problemList.length>0&&(
        
       
          problemList.map((element, idx) => {           
            return (

             
                 <div className=" col-xs-6 col-md-4 pt-3 pb-3">
  
  
  <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">{element.problems}:</label>
                                </div>
                   <div className="col-md-8">
                      <input
                        
                        type="number"
                        style={inputStyle}
                        name="buyer"
                        value={element.problemValue == undefined ? "" : element.problemValue}
                        onChange={(e) => {
                              element.problemValue = parseInt(e.target.value);                                           
                          setProblemList((data) => [...data])
            
                        }}
                        ref={register({ required: true })}
                      />
                    </div>
                            </div>

  </div>      

            );
          })
  
    )}

</div>
 {/* </div> */}
 <div>
      <div className="form-row">
        <div className="form-group col-md-12">
          <div className="pull-right" style={{ marginRight: "1.5em" }}>
            <button
              className="btn btn-primary"
               onClick={postAllData}
             
            >
              {" "}
              <i className="fa fa-floppy-o "></i>
              Submit
            </button>
            <button className="btn btn-danger" onClick={backToList}>
              <i className="fa fa-repeat"> </i> Reset
            </button>
           
          </div>
        </div>
      </div>
    </div>
   
{data.length>0 &&(
   <div>
  <Grid container spacing={1}>
      <Grid item xs={12}>
        <MaterialTable
          title="Po List"
          // onSelectionChange={handleSelectChange}
          columns={columns}
           data={data}
          icons={tableIcons}
          style={{
            whiteSpace: "pre",
            overflowY: "auto",
            overflowX: "auto",
            textOverflow: "ellipsis",
          }}
          options={{
            selection: false,
            showTitle: false,
            toolbar: true,
            search: true,
            paging: false,

            headerStyle: {
              position: "static",
              top: "0",
              backgroundColor: "#3c8dbc",
              color: "#fff",

              height: 10,
              width: 10,
              fontSize: "12px",
              overflow: "hidden",
              textAlign: "center",
            },
            cellStyle: {
              backgroundColor: "#05AABE",
              color: "#fff",
              height: 25,
              padding: 2,
              textAlign: "center",
            },
            rowStyle: {
              // fontSize: "13px",
              // border: "none",
              height: 25,
              padding: 2,
            },
            width: "600px",
            maxBodyHeight: "2000px",
            overflowY: "inherit",
            overflowX: "inherit",
            actionsColumnIndex: -1,
            addRowPosition: "first",
          }}
        />
      </Grid>
    </Grid>

    <div>
      <div className="form-row">
        <div className="form-group col-md-12">
          <div className="pull-right" style={{ marginRight: "1.5em" }}>
            <button
              className="btn btn-primary"
               onClick={postAllData}
              // disabled={planned === 0 ? false : true}
            >
              {" "}
              <i className="fa fa-floppy-o "></i>
              Submit
            </button>
            <button className="btn btn-danger" onClick={backToList}>
              <i className="fa fa-repeat"> </i> Reset
            </button>
            <button
              type="button"
              className="btn btn-info"
              onClick={backToList}
              data-toggle="tooltip"
              data-placement="Back"
              title="Close"
            >
              <i className="fa fa-arrow-left"> </i> Back
            </button>
          </div>
        </div>
      </div>
    </div>
      </div>

      
)}

<React.Fragment>
        <Modal
          show={machineModalSetup}
          // onHide={handleCloseMeasurement}
          backdrop="static"
          keyboard={false}
          size="mm"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setMachineModalSetup(false)}
            closeButton
          >
            <Modal.Title>
              <h1
                style={{ color: "white", fontWeight: "bold" }}
                className="text-center p-0"
              >
                <u>Machine Setup</u>
              </h1>
            </Modal.Title>
          </Modal.Header>
          <Modal.Body>
           
            <div className="col-md-12">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4  control-label">Machine Name:</label>
                  <div className="col-md-8 ">
                    <input
                      autocomplete="off"
                      type="text"
                      style={inputStyle}
                      id="Length"
                      name="Length"
                      placeholder="Machine Name"
                    
                      ref={register({ required: true })}
                      onChange={(e) => {
                         setMachineName(e.target.value);
                      }}
                    />
                 
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-12">
              <div className="row ">
                <div className="col-md-12">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Number:
                      </label>
                      <div className="col-md-8 ">
                        <input
                          autocomplete="off"
                          type="text"
                          id="Width"
                          style={inputStyle}
                          name="Width"
                          placeholder="Machine No"
                        
                          ref={register({ required: true })}
                          onChange={(e) => {
                             setMachineNo(e.target.value);
                          }}
                        />
                        
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* <div className="form-group col-md-12">
                            <div className="row">
                                <div className="col-md-4 text-right">
                                    <label className="control-label">Company:</label>
                                </div>
                                <div className="col-md-8">
                                    <Controller 
                                        render={()=> (
                                                <Select styles={{ menu: (provided) => ({ ...provided, zIndex: 9999 }) }}
                                                    options={itemCodeOption}
                                                    onChange={(e) => {
                                                                 handleChangeItemCode(e.value);
                                                                setSelectedItemCode({  label: e.label, value: e.value  });
                                                                // loadDataList(e.value,0,0);
                                                            }}
                                                    value={{ value: selectedItemCode.value, label: selectedItemCode.label}}
                                               
                                                    />
                                                
                                            )}
                                        name="buyerid"
                                        control={control}
                                        ref={register({ required: true })}
                                        // isDisabled={data.length>0}
                                     />
                                </div>
                            </div>
                        </div> */}
           
          </Modal.Body>
          <Modal.Footer>
            <Button variant="primary"
              onClick={postMachine}
             >
              Save
            </Button>

            <Button
              variant="danger"
              onClick={(e) => setMachineModalSetup(false)}
            >
              Close
            </Button>

            <Button variant="danger"
            //  onClick={resetMeasurementForm}
             >
              Reset
            </Button>
          </Modal.Footer>
        </Modal>
      </React.Fragment>
    
  </>
  );
}

export default GrnEdit;
