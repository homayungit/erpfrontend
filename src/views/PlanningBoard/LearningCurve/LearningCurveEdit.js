import React, { useState, useEffect, useContext } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";

import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import * as Yup from "yup";
import tableIcons from "src/views/table_mui/TableMui";



require("./styles2.css");

function LearningCurveEdit() {
    const history = useHistory();
    const { Id } = useParams();

    const backToList = () => {
        history.goBack();
        reset();

    }
    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        color: "black",
    };
    const schema = Yup.object().shape({
        id: Yup.string(),
        title: Yup.string().required("Please Enter Title"),
        note: Yup.string().required("Please Enter Note"),           
    });

    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
        resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    });

    const [iserror, setIserror] = useState(false);
    const [errorMessages, setErrorMessages] = useState([]);
    
    const [title, setTitle] = useState(null);
    const [note, setNote] = useState(null);
    const [masterId, setMasterId] = useState(null);
    const globalValue = useContext(GlobalValue);
    const [data, setData] = useState([]);
    const [detailData, setDetailData] = useState([]);
    const [sl, setSlNo] = useState(0)

    
   
    useEffect(() => {
        GetMasterByID();
    }, [Id])


    const GetMasterByID = async () => {

        instance
        .post(
          `Planning_unit/get_pp_learning_curve_by_id/${
            encodeURIComponent(Id)}`
        )
        .then((res) => {
            var result = JSON.parse(res.data.res); 
            setMasterId(result[0].id)
            setTitle(result[0].title);
            setNote(result[0].note);
            setData(result[0].learningData);
            setDetailData(result[0].learningData);
            
        });
        

    }


    const checkMasterData = ()=>{
        if(title && note){
            return true
        }else{
            return false
        }

    }
debugger;
    const postAllData = () => {

        const masterData = {};
        masterData.id = 0;
        masterData.title = 'Apple'; //title;
        masterData.note = 'Ceder';// note;
        masterData.active= 1;
        const master = {  ...masterData, ...globalValue}

        if (checkMasterData()) {

            instance.post("Planning_unit/pp_Learning_Curves_Insert", JSON.stringify({
                id: masterId,
                title: title,
                note: note,
                active: 1,
                ...globalValue
            }))
              
                .then((res) => {
                    if (res.data.res === "Duplicate found") {
                        toast.error("Duplicate Found");
                    } else {
                        setMasterId(parseInt(res.data.res));
                        toast.success(`Successfully Updated`)
                        if(res.data.res>0){
                            if(detailData.length>0){
                                detailData.forEach((data)=>{
                                    if (data.dayno && data.daytargetpc) {
                                        instance.post("Planning_unit/pp_Learning_Curve_Details_Insert", JSON.stringify(
                                            {
                                                id: data.id,
                                                learningcurveid : masterId,
                                                dayno :  data.dayno,
                                                daytargetpc :  data.daytargetpc,                                               
                                                active: data.active,                                         
                                                userid: globalValue.userid,
                                                adloginid:globalValue.adloginid,
                                            }
                                        ))        
                            .then((res) => {
                                history.push("/planning/learning-curve-list")
                            })} 
                                    
                                })
                              
                            }else{
                                toast.error(`Details data not found`)
                            }
                          
                        }

                
                    }
                })
        } else {
            toast.error("Please Select All Required Fields ..!!!");
        }
    }


    const handleRowAdd = (newData, resolve) => {

        let errorList = [];
        if (
            newData.dayno === "" ||
            newData.dayno === "undefined" ||
            newData.dayno === undefined
        ) {
            errorList.push("Please Enter Bal Qty");
        }
        if (
            newData.daytargetpc === "" ||
            newData.daytargetpc === "undefined" ||
            newData.daytargetpc === undefined
        ) {
            errorList.push("Please Enter Color");
        }
        
        
        if (errorList.length < 1) {
          
            setData([...data, newData]);
            setDetailData([...data, newData]);
            resolve();


        } else {
            setErrorMessages(errorList);
            setIserror(true);
            resolve();
        }
    };

    const handleRowUpdate = (newData, oldData, resolve) => {

        let errorList = [];
        if (
            newData.dayno === "" ||
            newData.dayno === "undefined" ||
            newData.dayno === undefined
        ) {
            errorList.push("Please Enter Color");
        }
        if (
            newData.daytargetpc === "" ||
            newData.daytargetpc === "undefined" ||
            newData.daytargetpc === undefined
        ) {
            errorList.push("Please Enter RollNo");
        }
        
       
        if (errorList.length < 1) {
            const dataUpdate = [...data];
            const index = oldData.tableData.id;
            dataUpdate[index] = newData;
            setData([...dataUpdate]);
            setDetailData([...dataUpdate]);
            resolve();

        } else {
            toast.error(...errorList);
           
        }
    };


    var columns = [    
        { title: "id", field: "id", hidden: true },
     
        {
            title: "SL", field: "sl",
            width:"50px",
            render: rowData => rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
            editComponent: (rowData) => {
                return (
                    <input
                        type="number"
                        style={inputStyle}
                        disabled
                        onChange={() => {
                            console.log(rowData)
                        }}
                        value={rowData.rowData.tableData ? rowData.rowData.tableData.id + 1 : (sl + 1)}
                   
                    />
                );
            },
        },
        {
            title: "Day No",
            field: "dayno",
            width:"150px",

            editComponent: (props) => {
                return (
                    <input
                    type="number"
                        style={inputStyle}
                        defaultValue={
                            props.rowData.item ? props.rowData.item : props.item
                        }
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },       
        {
            title: "Day Target %",
            field: "daytargetpc",
            width:"150px",
            editComponent: (props) => {
                return (
                    <input
                    type="number"
                        style={inputStyle}
                        defaultValue={
                            props.rowData.daytargetpc ? props.rowData.daytargetpc : props.daytargetpc
                        }
                        onChange={(e) => {

                            props.onChange(e.target.value)
                        }}
                    />
                );
            },
        },     
    ];

    const resetForm = (e) => {
        // history.goBack();
        // reset();
        // e.preventDefault();
         setTitle("");
         setTitle(null);
         setNote("");
         setNote(null);
         setMasterId(0);
         setData([]);
        setMasterId(null);
     
        setDetailData([]);
    };

    return (
        <>
            <ToastLoad />
            <div className="card">
                <div>
                    <div className="card-body" style={{ background: "rgb(182, 226, 182)", paddingTop: "5px" }}>
                        <div className="form-row">
                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Title:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                style={inputStyle}
                                                name="title"
                                                value={title}
                                                ref={register({ required: true })}
                                            onChange={(e) => {
                                                setTitle(e.target.value)
                                            }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            

                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4 control-label required">
                                            Note:
                                        </label>
                                        <div className="col-md-7">
                                            <input
                                                type="text"
                                                style={inputStyle}                                              
                                                ref={register({ required: true })}
                                                name="note"   
                                                value={note}                                           
                                                onChange={(e) => {
                                                    setNote( e.target.value )
                                                }}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>

                       

                    </div>
                </div>
            </div>
            
            <Grid container spacing={1}>
                <Grid item xs={12}>


                    <MaterialTable
                        columns={columns}
                        title="Learning Curve Details"
                        icons={tableIcons}
                        data={data}
                        style={{
                            whiteSpace: "pre",
                            overflowY: "auto",
                            textOverflow: "ellipsis",
                            overflow:"hidden",
                        }}
                        localization={{
                            toolbar: {
                                exportCSVName: "Export Excel",
                                exportPDFName: "Export PDF",
                            },
                        }}
                        options={{
                            exportButton: true,
                            exportAllData: true,
                            paging: false,
                            headerStyle: {
                                position: "sticky",
                                top: "0",
                                backgroundColor: "#3c8dbc",
                                fontSize: "12px",
                            },
                            maxBodyHeight: 400,
                            actionsColumnIndex: -1,
                            addRowPosition: "last",
                            overflowY: "scroll",
                        }}

                        editable={{
                            onRowAdd: newData =>
                                new Promise((resolve, reject) => {
                                    setTimeout(() => {
                                        handleRowAdd(newData, resolve)
                                    }, 10)
                                }),
                            onRowUpdate: (newData, oldData) =>
                                new Promise((resolve, reject) => {
                                    setTimeout(() => {
                                        handleRowUpdate(newData, oldData, resolve);
                                         resolve();
                                    }, 10)
                                }),
                                onRowDelete: oldData =>
                                new Promise((resolve, reject) => {
                                    setTimeout(() => {
                                        debugger;
                                        const dataDelete = [...data];
                                        const index = oldData.tableData.id;
                                        dataDelete[index].active = 2
                                        detailData[index].active = 2
                                        setDetailData([...detailData])
                                       
                                          dataDelete.splice(index, 1);
                                         setData([...dataDelete]);
                                         console.log(detailData);
                                        resolve();
                                    }, 1000)
                                }),
                        }}
                    />

                </Grid>

            </Grid>

            <div className="col-lg-12">
                                <div className="pull-right">
                                    <button
                                        className="btn btn-primary"
                                        onClick={postAllData}
                                        // disabled={masterId}
                                    > <i className="fa fa-floppy-o "></i>
                                        Submit
                                    </button>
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
                                    <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>


                                </div>
                            </div>

        </>
    )
}
export default LearningCurveEdit;