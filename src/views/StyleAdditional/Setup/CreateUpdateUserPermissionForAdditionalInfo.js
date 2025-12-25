import React from 'react'
import { Fragment } from 'react'
import ToastLoad from 'src/reusable/ToastLoad'
import { useForm, Controller } from "react-hook-form";
import Select from 'react-select'
import instance from "src/axios/axiosHeader";
import { useState, useEffect, useContext } from 'react';
import GlobalValue from "src/GlobalValue";
import { Paper } from "@material-ui/core";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { toast } from "react-toastify";

function CreateUpdateListBuyerWiseCompany() {
    const { register, control, handleSubmit, errors, reset } = useForm({
        mode: "onTouched",
    });

    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
    const [buyer, setBuyer] = useState([]);
    const inputStyle = {
        width: "100%",
        height: "30px",
        border: "1px solid #ced4da",
        borderRadius: "0.25rem",
        borderRadius: "0.25rem",
    };

    useEffect(() => {
        loadUserOptions('0');
    }, []);

    const [IsShow, setIsShow] = useState(false);

    const globalValue = useContext(GlobalValue);
    const [data, setData] = useState([{ CompanyName: "", ShortName: "", IsSnowtexCompany: "" }])
    const [selectedUser, setSelectedUser] = useState({label:'', value:''});
    const [userList, setUserList] = useState([]);
   
     const loadUserOptions = (id) => {

       console.log(id);
       id === undefined ? (id = "undefined") : (id = id);
       // debugger;
       return instance
         .post(`style_additional/GetDropDownUser/${encodeURIComponent(id)}`)
         .then((res) => {
            debugger
            setUserList(res.data.res)}
        );
     };


    const loadData = (id) => {
        return instance.post(`style_additional/get_style_additional_for_permission/${id}`).then((res) => {
            var result = JSON.parse(res.data.res)
            result.forEach(element => {

                if (element.active) {
                    element.tableData = { checked: true }
                }

            });
            setData(result);
          
            setIsShow(true);
        });
    };

    const resetForm = () => {
        setData([{ CompanyName: "", ShortName: "", IsSnowtexCompany: "" },])
        setIsShow(false);
    };
    const resetButton = () => {
        setData([{ CompanyName: "", ShortName: "", IsSnowtexCompany: "" },])
        setSelectedBuyer({ label: "", value: "" })
        setIsShow(false);
    };

    var column = [
        { title: "Id", field: "id", hidden: true },
        { title: "Active", field: "active", width: "10%", hidden: true, },
        { title: "Operation", field: "operation", },
    ]

    const clickHandler = () => {
debugger
        if (selectedUser.value) {

            loadData(selectedUser.value)
        } else {
            toast.error("Please Select All Required Fields..!!!");
        }
    }


    const Submit = async () => {
        var DetailArray = [];
        data.forEach((element) => {
            if(element.tableData.checked === true ||  element.id>0){
                DetailArray.push({
                    id : element.id === "" || element.id === undefined? 0: element.id,
                    erpuserid : selectedUser.value,
                    additionalinfoid : element.additionalid,
                    active : element.tableData.checked === true?1:0,
                    userid : globalValue.userid,
                    adloginid : globalValue.adloginid
                })
            
            }
        })

        var fdata = data;
        const pdata = []
        // fdata.forEach((element, idx) => {
        //     if (element.tableData.checked === true || element.id > 0) {
        //         if (element.tableData.checked === true) {
        //             element.active = 1;
        //         } else {
        //             element.active = 0;
        //         }
        //         isCheckedRequired = false;
        //         pdata.push(element);
        //     }
        // });

        var masterData = {};
    masterData.id = 0;
    masterData.detaildata = DetailArray;

    const master = { ...masterData, ...globalValue };

        if (!selectedUser.value) {
            alert("Please Select a user");
            return;

        } else {
            instance
                    .post(
                      "style_additional/AddUpdateUserPermission",
                      JSON.stringify(master)
                    )
                    .then((res) => {
                      var vMasterId = parseInt(res.data.res);
                      if (parseInt(vMasterId) > 0) {
                        setSelectedUser({label:'',value:''});
                        setData([]);
                        setIsShow(false);
                        toast.success(`Successfully Saved`);
                      } else {
                        toast.error(`Data not saved`);
                      }
                    });
        }
    }
    return (
        <Fragment>
            <ToastLoad />
            <div className="row">
                <div className="col-md-6">
                    <div className="form-horizontal">
                        <div className="row form-group">
                            <label className="col-md-2  control-label required">User :</label>
                            <div className="col-md-10 ">
                            <Controller
                                                  render={({ onChange, value }) => (
                                                    <Select
                                                      styles={{
                                                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                      }}
                                                      options={userList ? userList : []}
                                                      onInputChange={(val) => {
                                                        if (typeof val === "string") {
                                                          loadUserOptions(val);
                                                        
                                                        }
                                                      }}
                                                      onChange={(e) => {
                                                        onChange(e.label);
                                                        
                                                        setSelectedUser({
                                                          label: e.label,
                                                          value: e.value,
                                                        });
                                                        setData([]);
                                                        setIsShow(false);
                                                      }}
                                                      value={{
                                                        value: selectedUser.value,
                                                        label: selectedUser.label,
                                                      }}
                                                    />
                                                  )}
                                                  name="buyer"
                                                  control={control}
                                                />





                            </div>
                        </div>
                    </div>
                </div>
                {/* <div className="col-md-4">
                    <button
                        type="button"
                        className="btn btn-info"
                        onClick={clickHandler}
                        title="Search">
                        <i className="fa fa-search"></i>
                    </button>
                </div> */}
                 <div className="col-md-2">
            <ul className="list-inline m-0 pull-left">
              <li className="list-inline-item">
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                  onClick={clickHandler}
                >
                  <i className="fa fa-search"></i> Search
                </button>
              </li>
            </ul>
            <ul className="list-inline m-0 pull-left">
              <li className="list-inline-item">
                <button
                  type="button"
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Clear"
                  onClick={() => {
                    setSelectedUser(null);
                    reset(
                      // { id: { id: "", username: "" } },
                      selectedUser,
                      setData([]),
                      setIsShow(false),
                      setSelectedUser({ label: "", value: "" }),
                      //loadUserOptions('0')
                    );
                  }}
                >
                  <i className="fa fa-repeat"></i> Clear
                </button>
              </li>
            </ul>
          </div>
            </div>

            {IsShow === true && (
                <div className="row">
                    <div className="col-md-8">
                        <Paper style={{ padding: "2em", minHeight: "600px" }}>
                            {data && (
                                <MaterialTable
                                    columns={column}
                                    data={data}
                                    icons={tableIcons}
                                    title="Field List"
                                    options={{
                                        search: true,
                                        paging: false,
                                        headerStyle: {
                                            position: "sticky",
                                            top: "0",
                                            backgroundColor: "#3c8dbc",
                                            color: "#fff",
                                            fontSize: "12px",
                                        },
                                        maxBodyHeight: "500px",
                                        actionsColumnIndex: -1,
                                        addRowPosition: "first",
                                        selection: true,
                                    }}
                                />
                            )}
                        </Paper>
                        <ul className="list-inline m-0 pull-right">
                            <li className="list-inline-item">
                                <button
                                    type="submit"
                                    className="btn btn-primary"
                                    id="submit"
                                    data-toggle="tooltip"
                                    data-placement="top"
                                    title="Save"
                                    onClick={Submit}
                                >
                                    <i className="fa fa-floppy-o"></i> Submit
                                </button>
                            </li>
                         
                        </ul>
                    </div>
                </div>
            )}
        </Fragment>
    )
}

export default CreateUpdateListBuyerWiseCompany
