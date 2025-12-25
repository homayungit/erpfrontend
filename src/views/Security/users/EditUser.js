import React, { useEffect, useState, useContext } from 'react';
import { Controller, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import moment from "moment";
import instance from '../../../axios/axiosHeader';
import 'moment';
import { useHistory, useLocation, useParams } from 'react-router';
import LoaderBar from 'src/reusable/LoaderBar';
import GlobalValue from 'src/GlobalValue';
import AsyncSelect from 'react-select/async';
import DataTable from 'react-data-table-component';

const EditUser = props => {
    const globalValue = useContext(GlobalValue);
    const [rowSelectValue, setrowSelectValue] = useState();
    const { Id } = useParams();

    var initialValue = {
        id: '',
        usertypeid: '',
        typename: '',
        username: '',
        password: '',
        fullname: '',
        employeeid: '',
        photo: '',
        doj: '',
        dob: '',
        phoneno: '',
        email: '',
        designation: '',
        departmentid: '',
        sectionid: '',
        subsectionid: '',
        unitid: '',
        accesshours: '',
        loginexpiredon: '',
        tokenid: '',
        active: ''
    }


    const [companys, setcompanys] = useState([]);
    const [page, setPage] = useState(1);
    const countPerPage = 15;

    const [editdata, seteditdata] = useState(initialValue);



    const onInputChange = e => {
        seteditdata({ ...editdata, [e.target.name]: e.target.value });

    };

    useEffect(() => {
        GetByID();
        getcompanyList();
    }, []);



    const GetByID = async () => {
        const headers = {
            'Content-Type': 'application/json'
        };

        const result = await instance.post(`UserInfos/GetByID/${
            encodeURIComponent(Id)}`, { headers });

        seteditdata(result.data.res);

    };

    const getcompanyList = async () => {
        const result = await instance.post(`UserInfos/UserWiseCompany/${
            encodeURIComponent(Id)}`);

        setcompanys(result.data.res);
        //console.log(result.data.res);
    };
    const customStyles = {
        title: {
            style: {
                fontSize: '15px',
            }
        },
        rows: {
            style: {
                minHeight: '20px', // override the row height
            }
        },
        headCells: {
            style: {
                // fontSize: "10px", shahir
                fontSize: "12px",
                fontWeight: "300",
                textTransform: "uppercase",
                backgroundColor: "#3c8dbc",
                color: "#FFF",
                // paddingLeft: '0 8px'
            },
        },
        cells: {
            style: {
                fontSize: '13px',
                //paddingLeft: '0 8px',
            },
        },
    };

    // ---------------------------------------

    const columns = [

        {
            name: 'ID',
            selector: 'id',
            sortable: true,
            hide: 2000

        },
        {
            name: 'User ID',
            selector: 'userid',
            hide: 2000

        },
        {
            name: 'Active',
            selector: 'active',
            hide: 2000

        },
        {
            name: 'Company ID',
            selector: 'companyid',
            hide: 2000

        },
        {
            name: 'Company Short Name',
            selector: 'shortname',
            sortable: true
        },
        {
            name: 'Company Name',
            selector: 'companyname',
            sortable: true
        },
        {
            name: "Is Default",
            selector: 'isdefault',
            cell: row => <div data-tag="allowRowEvents"><input type="checkbox" defaultChecked={row.isdefault == 1 ? true : false} onChange={(e) => { row.isdefault = (e.target.checked == true ? 1 : 0) }} /></div>,
        }


    ];
    //console.log(editdata);
    ///-----Dropdown Load
    const [selectedUserType, setSelectedUserType] = useState(null);

    const [selectedCompany, setSelectedCompany] = useState(null);
    const [selectedUnit, setSelectedUnit] = useState(null);
    const [selectedSection, setSelectedSection] = useState(null);
    const [selectedSubSection, setSelectedSubSection] = useState(null);
    const [selectedDepartment, setSelectedDepartment] = useState(null);
    const loadUserTypeOptions = () => {
        return instance.post("Common/GetDropDownUserType").then(res => res.data.res);
    }
    const loadCompanyOptions = () => {
        return instance.post("Common/GetDropDownCompany").then(res => res.data.res);
    }
    const loadUnitOptions = () => {
        return instance.post("Common/GetDropDownUnit").then(res => res.data.res);
    }
    const loadSectionOptions = () => {
        return instance.post("Common/GetDropDownSection").then(res => res.data.res);
    }
    const loadSubSectionOptions = () => {
        return instance.post("Common/GetDropDownSubSection").then(res => res.data.res);
    }
    const loadDepartmentOptions = () => {
        return instance.post("Common/GetDropDownDepartment").then(res => res.data.res);
    }
    // handle selection
    const handleChangeUserType = value => {
        setSelectedUserType(value);
    }
    const handleChangeCompany = value => {
        setSelectedCompany(value);
    }
    const handleChangeDepartment = value => {
        setSelectedDepartment(value);
    }
    const handleChangeUnit = value => {
        setSelectedUnit(value);
    }
    const handleChangeSection = value => {
        setSelectedSection(value);
    }
    const handleChangeSubSection = value => {
        setSelectedSubSection(value);
    }

    ///-----Dropdown
    const schema = Yup.object().shape({

        fullname: Yup.string()
            .required('Full Name is required'),
        username: Yup.string()
            .required('User Name is required'),

        email: Yup.string()
            .required('Email is required')
            .email('Email is invalid'),
        password: Yup.string()
            .required('Password is required'),

    });

    const history = useHistory();
    const backToList = () => {
        history.goBack();
        reset();

    }

    const { register, handleSubmit, errors, reset, control } = useForm({
        resolver: yupResolver(schema)
    });



    const inputStyle = { width: '100%', height: "30px", border: '1px solid #ced4da', borderRadius: "0.25rem" };




    const onSubmit = async (data) => {
        var array = [];
        //console.log(companys);
        if (rowSelectValue) {
            //debugger;
            //console.log(rowSelectValue);
            rowSelectValue.forEach((element) => {
                array.push({ ...element, active: 1 });
            });
        }
        var companylist = [];
        if (array.length > 0) {
            companylist = array;
        } else {
            companys.forEach((element) => {
                companylist.push({ ...element, active: 2 });
            });
        }
        var usertype = data.usertypeid.id;
        //var company = data.companyid.id;
        var unit = data.unitid.id;
        var department = data.departmentid.id;
        var section = data.sectionid.id;
        var subsection = data.subsectionid.id;
        var finaldata = {}
        if (!data.dob & !data.doj) {
            finaldata = { ...data, dob: null, doj: null }
        } else if (!data.dob) {
            finaldata = { ...data, dob: null }
        } else if (!data.doj) {
            finaldata = { ...data, doj: null }
        } else {
            finaldata = { ...data };
        }
        var fdata = { ...finaldata, usertypeid: usertype, unitid: unit, departmentid: department, sectionid: section, subsectionid: subsection, companylist: companylist, ...globalValue }
        //console.log(fdata)
        debugger;
        await instance.post('UserInfos/CreateUpdate', JSON.stringify(fdata))
            .then(res => history.goBack())
            .catch(error => console.log(error))
            .finally(reset());
    }
    return (
        <div>

            {editdata.id > 0

                ? (
                    <form onSubmit={handleSubmit(onSubmit)} autoComplete="off">

                        <div className="row  ">
                            <input type="hidden" name="id" value={editdata.id} onChange={onInputChange} ref={register} />
                            <div className="col-md-5">
                                <div className="form-horizontal">

                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >Full Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="fullname" value={editdata.fullname || ""} placeholder="Enter Full Name" onChange={e => onInputChange(e)} ref={register} />
                                            {errors.fullname && <span style={{ color: "hotpink" }}>{errors.fullname.message}</span>}

                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >User Name:</label>
                                        <div className="col-md-8 ">
                                            <input type="text" style={inputStyle} name="username" value={editdata.username || ""} placeholder="Enter Username" onChange={e => onInputChange(e)} ref={register} />
                                            {errors.username && <span style={{ color: "hotpink" }}>{errors.username.message}</span>}
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >Password:</label>
                                        <div className="col-md-8 ">
                                            <input type="password" style={inputStyle} name="password" value={editdata.password || ""} placeholder="Enter Password" onChange={e => onInputChange(e)} ref={register} />
                                            {errors.password && <span style={{ color: "hotpink" }}>{errors.password.message}</span>}
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label required"  >Email:</label>
                                        <div className="col-md-8 ">
                                            <input type="email" style={inputStyle} name="email" value={editdata.email || ""} placeholder="Enter Email" onChange={e => onInputChange(e)} ref={register} />
                                            {errors.email && <span style={{ color: "hotpink" }}>{errors.email.message}</span>}
                                        </div>

                                    </div>
                                    <div className="row form-group">
                                        <label className="col-md-3  control-label required">UserType</label>
                                        <div className="col-md-8 ">
                                            <Controller
                                                control={control}
                                                name="usertypeid"
                                                defaultValue={{ id: editdata.usertypeid, typename: editdata.typename }}
                                                as={
                                                    <AsyncSelect
                                                        cacheOptions
                                                        defaultOptions
                                                        value={selectedUserType}
                                                        getOptionLabel={e => e.typename}
                                                        getOptionValue={e => e.id}
                                                        loadOptions={loadUserTypeOptions}
                                                        onChange={handleChangeUserType}
                                                        isClearable={true}
                                                    />
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"  >Date of Birth:</label>
                                        <div className="col-md-8 ">
                                            <input type="date" style={inputStyle} name="dob" value={moment(editdata.dob).format('yyyy-MM-DD') || ""} placeholder="Enter Birthdate" onChange={e => onInputChange(e)} ref={register} />
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"  >Date of Join:</label>
                                        <div className="col-md-8 ">
                                            <input type="date" style={inputStyle} name="doj" value={moment(editdata.doj).format('yyyy-MM-DD') || ""} placeholder="Enter JoinDate" onChange={e => onInputChange(e)} ref={register} />
                                        </div>
                                    </div>




                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"  >Unit:</label>
                                        <div className="col-md-8 ">
                                            <Controller
                                                control={control}
                                                name="unitid"
                                                defaultValue={{ id: editdata.unitid, unitname: editdata.unitname }}
                                                as={
                                                    <AsyncSelect
                                                        cacheOptions
                                                        defaultOptions
                                                        value={selectedUnit}
                                                        getOptionLabel={e => e.unitname}
                                                        getOptionValue={e => e.id}
                                                        loadOptions={loadUnitOptions}
                                                        //onInputChange={handleInputChange}
                                                        onChange={handleChangeUnit}
                                                    />
                                                }
                                            />
                                        </div>
                                    </div>
                                    <div className="row form-group" >
                                        <label className="col-md-3  control-label"  >Department:</label>
                                        <div className="col-md-8 ">
                                            <Controller
                                                control={control}
                                                name="departmentid"
                                                defaultValue={{ id: editdata.departmentid, departmentname: editdata.departmentname }}
                                                as={
                                                    <AsyncSelect
                                                        cacheOptions
                                                        defaultOptions
                                                        value={selectedDepartment}
                                                        getOptionLabel={e => e.departmentname}
                                                        getOptionValue={e => e.id}
                                                        loadOptions={loadDepartmentOptions}
                                                        //onInputChange={handleInputChange}
                                                        onChange={handleChangeDepartment}
                                                    />
                                                }
                                            />
                                        </div>
                                    </div>



                                </div>
                                <div className="row form-group" >
                                    <label className="col-md-3  control-label">Section:</label>
                                    <div className="col-md-8 ">
                                        <Controller
                                            control={control}
                                            name="sectionid"
                                            defaultValue={{ id: editdata.sectionid, sectionname: editdata.sectionname }}
                                            as={
                                                <AsyncSelect
                                                    cacheOptions
                                                    defaultOptions
                                                    value={selectedSection}
                                                    getOptionLabel={e => e.sectionname}
                                                    getOptionValue={e => e.id}
                                                    loadOptions={loadSectionOptions}
                                                    //onInputChange={handleInputChange}
                                                    onChange={handleChangeSection}
                                                />
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="row form-group" >
                                    <label className="col-md-3  control-label">Sub-Section:</label>
                                    <div className="col-md-8 ">
                                        <Controller
                                            control={control}
                                            name="subsectionid"
                                            defaultValue={{ id: editdata.subsectionid, subsectionname: editdata.subsectionname }}
                                            as={
                                                <AsyncSelect
                                                    cacheOptions
                                                    defaultOptions
                                                    value={selectedSubSection}
                                                    getOptionLabel={e => e.subsectionname}
                                                    getOptionValue={e => e.id}
                                                    loadOptions={loadSubSectionOptions}
                                                    //onInputChange={handleInputChange}
                                                    onChange={handleChangeSubSection}
                                                />
                                            }
                                        />
                                    </div>
                                </div>
                                <div className="row form-group" >
                                    <label className="col-md-3  control-label"  >Designation:</label>
                                    <div className="col-md-8 ">
                                        <input type="text" style={inputStyle} name="designation" value={editdata.designation || ""} placeholder="Enter Section" onChange={e => onInputChange(e)} ref={register} />
                                    </div>
                                </div>
                                <div className="row form-group" >
                                    <label className="col-md-3  control-label"  >Employee ID:</label>
                                    <div className="col-md-8 ">
                                        <input type="text" style={inputStyle} name="employeeid" value={editdata.employeeid || ""} placeholder="Enter Section" onChange={e => onInputChange(e)} ref={register} />
                                    </div>
                                </div>

                                <div className="row form-group" >
                                    <label className="col-md-3  control-label"  >Phone No:</label>
                                    <div className="col-md-8 ">
                                        <input type="text" style={inputStyle} name="phoneno" value={editdata.phoneno || ""} placeholder="Enter Section" onChange={e => onInputChange(e)} ref={register} />
                                    </div>
                                </div>


                            </div>

                            <div className="col-md-6">
                                <div className="row form-group">
                                    {companys
                                        ? (
                                            <DataTable
                                                title="Company List"
                                                columns={columns}
                                                data={companys}
                                                highlightOnHover

                                                customStyles={customStyles}
                                                noHeader={true}
                                                onSelectedRowsChange={(row) =>
                                                    setrowSelectValue(row.selectedRows)
                                                }
                                                selectableRowSelected={(row) => row.active == 1}
                                                selectableRows // add for checkbox selection
                                                Clicked
                                            />


                                        ) :
                                        (
                                            <LoaderBar />
                                        )
                                    }
                                </div>

                            </div>
                        </div>
                        <div className="row form-group">
                            <div className="col-lg-10 offset-sm-8">
                                <ul className="list-inline m-2">
                                    <li className="list-inline-item">
                                        <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Save"><i className="fa fa-edit"></i> Update</button>
                                    </li>

                                    <li className="list-inline-item">
                                        <button type="button" onClick={backToList} className="btn btn-info" data-toggle="tooltip" data-placement="Back" title="Close" ><i className="fa fa-arrow-left"> </i> Back</button>
                                    </li>
                                </ul>

                            </div>
                        </div>

                    </form>) : (
                    <LoaderBar />
                )}
        </div>
    )
}

export default EditUser;
