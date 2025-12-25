import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import { ErrorMessage } from "@hookform/error-message";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import { Button } from "react-bootstrap";
import MaterialTable from "material-table";
import makeAnimated from 'react-select/animated';
import { Add as AddIcon, Delete } from "@material-ui/icons";
import tableIcons from "src/views/table_mui/TableMui";
import { confirmAlert } from "react-confirm-alert";
import moment from "moment-timezone";
import ErrorList from "antd/lib/form/ErrorList";
import Grid from "@material-ui/core/Grid";

require("./styles.css");


function BWiseFobList() {

    const [errorList, setErrorList] = useState([])
    const [masterId, setMasterId] = useState([])
    const [seasonOption, setSeasonOption] = useState([])
    const [selectedSeason, setselectedSeason] = useState({ label: "", value: "" })
    const [styleOption, setStyleOption] = useState([])
    const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" })
    const [colorOption, setColorOption] = useState([])
    const [selectedColor, setSelectedColor] = useState({ label: "", value: "" })
    const [sizeOption, setSizeOption] = useState(null);
    const [selectedSize, setSelectedSize] = useState([])
    const [year, setYear] = useState([]);
    const [selectedYear, setSelectedYear] = useState({ value: "", label: "" });
    const [detailShow, setDetailShow] = useState(false);
    const [formShow, setFormShow] = useState(false);
    const globalValue = useContext(GlobalValue);
    const [buyerOption, setBuyerOption] = useState();
    const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
    const priceOption = [{ label: "Piece", value: "1" }, { label: "Dozen", value: "12" }]
    const [selectedPriceOption, setSelectedPriceOption] = useState({ label: "", value: "", })
    var mid = 0;
    const history = useHistory();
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
    const [dataGrid, setDataGrid] = useState([]);
    const { register, control, handleSubmit, errors, reset, getValues } = useForm({
        mode: "onTouched",
    });
    var setUpObject = {
        fob: '',
        cm: '',
        washcost: '',
        printcost: '',
        embcost: '',
        quilingcost: '',
        finishingcost: '',
        localcom: '',
        foreigncom: '',
        specialcom: '',
        commercialcost: '',
        profit: ''
    }
    const [initialValue, setInitialValue] = useState(setUpObject)
    const [demoData, setDemoData] = useState([])
    const [page, setPage] = useState(1);
    const [isdeletePermit,setIsdeletePermit] =useState(null);

    const ClearIndicatorStyles = (base, state) => ({
        ...base,
        cursor: 'pointer',
        color: state.isFocused ? 'blue' : 'black',
    });
    const animatedComponents = makeAnimated();
    const loadStyleOptions = (val) => {
        //debugger
        return instance
            .post(`Common/getStyleBuyerSeason/${
                encodeURIComponent(selectedBuyer.value)}/${
                  encodeURIComponent(val)}`)
            .then((res) => setStyleOption(res.data.res));
    };

    const handleChangeBuyer = (value) => {
        setSelectedStyle({ label: "", value: "" });
        setSelectedSize({ label: "", value: "" });
        var buyer = value;
        instance
            .post(`Common/buyerwiseseason/${
                encodeURIComponent(buyer)}`)
            .then((res) => setSeasonOption(res.data.res));
    };

    const handleDelete = (row) => {

        debugger
        var finaldata = {
            id: row.id, year: row.year, buyerId: row.buyerId, styleId: row.styleId, seasonId: row.seasonId, colorId: row.colorId, sizeId: row.sizeId, ...globalValue
        };

        confirmAlert({
            customUI: ({ onClose }) => {
                return (
                    <div className="alert alert-success">
                        <h1>Are you sure?</h1>
                        <p>You want to delete this record?</p>
                        <button className="btn btn-danger" onClick={onClose}>
                            No
                        </button>{" "}
                        <button
                            className="btn btn-success"
                            onClick={() => {

                                instance
                                    .post("ProductionAccounts/DeleteMaster", JSON.stringify(finaldata))
                                    .then((res) => {
                                        if (res) {
                                            toast.success("SuccessFully Deleted")
                                            getGridList()
                                        }


                                    })
                                    .catch((error) => console.log(error))
                                    .finally()
                                onClose();
                            }}
                        >
                            Yes, Delete it!
                        </button>
                    </div>
                );
            },
        });
    };
    const checkAllRequiredValue = () => {
        //debugger;
        if (selectedYear.label && selectedBuyer.label && selectedSeason.label && selectedColor.label && selectedSize.label) {
            return true;
        } else {
            toast.error("Please select all required fields...!!!!");
            return false;
        }
    }

    const getYear = () => {
        instance.post("Common/GetYear").then((res) => {
            setYear(res.data.res);
            var data = res.data.res;
            var date = new Date().toLocaleString("en-us", {
                month: "long",
                year: "numeric",
                day: "numeric",
            });

            data.forEach((element) => {
                if (element.label === date.split(" ")[2]) {
                    setSelectedYear(element);
                }
            });
        });
    };





    useEffect(() => {
        loadBuyerOptions();
        getYear();
        GetUserDeletepermission();
    }, [])

  const GetUserDeletepermission = async () => {
    debugger;
    setIsdeletePermit(null);
  
    var url=(window.location.href).split("#")[1];
    
      var data={
         id: globalValue.userid,
         menujson:url
      }
      await instance
     .post(
       "Common/get_user_delete_permission",
       JSON.stringify(data) 
     )
     .then((res) => {
     if(res.data.res==="false"){
      setIsdeletePermit(false);
     }else{
      setIsdeletePermit(true);
     }
    
     })
     .catch((err) => {
      setIsdeletePermit(null);
      console.log(err)
     });
    
  };


    useEffect(() => {
        getGridList();
    }, [page]);

    function resetForm2(e) {
        e.preventDefault();
        setSizeOption([]);
        setSelectedStyle([]);
        setStyleOption([]);
        setSelectedBuyer([]);
        setselectedSeason([]);
        setSeasonOption([]);
        setSelectedColor([]);
        setColorOption([]);
        setSelectedSize([]);
        setSizeOption([]);
        getYear();
        getGridList();

    }
    const loadBuyerOptions = () => {
        return instance
            .post("Common/GetDropDownBuyer")
            .then((res) => setBuyerOption(res.data.res));
    };

    const loadColorOptions = (val) => {
        instance
            .post(`Common/getColorStyleBuyerSeason/${
                encodeURIComponent(selectedBuyer.value)}/${
                    encodeURIComponent(selectedSeason.value)}/${
                        encodeURIComponent(val)}`)
            .then((res) => setColorOption(res.data.res));

    }

    const loadSizeOptions = (val) => {
        instance
            .post(`Common/getSizeColorStyleBuyerSeason/${selectedBuyer.value}/${selectedSeason.value}/${selectedStyle.value}/${val}`)
            .then((res) => {
                setSizeOption(res.data.res);
            });
    }
    const handleEdit = (row) => {
        history.push({
            pathname: "/Productionlanning/BWiseFOBCMEntryUpdate/" + row.mid,
        });
    };

    const [data, setData] = useState({})


    const getGridList = async () => {
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };

        // console.log(data)
        debugger
        await instance
            .post("ProductionAccounts/GetAllMasterDetails", data)
            .then((res) => {
                setData(res.data.res);
            })
            .catch((err) => {
                setData({});
            });
    };

    const customStyles = {
        title: {
            style: {
                fontSize: "15px",
            },
        },
        rows: {
            style: {
                minHeight: "20px", // override the row height
            },
        },
        headCells: {
            style: {
                // fontSize: "10px",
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
                fontSize: "13px",
                //paddingLeft: '0 8px',
            },
        },
    };

    const SearchForMaster = () => {
        const arr = [];
        const len = arr.length;
        const result = checkAllRequiredValue();
        if (result) {
            setData([]);
            instance
                .post(`ProductionAccounts/GetMasterId`, JSON.stringify(
                    {
                        year: selectedYear.label.toString(),
                        buyerId: selectedBuyer.value.toString(),
                        seasonId: selectedSeason.value.toString(),
                        styleId: selectedStyle.value.toString(),
                        colorId: selectedColor.value.toString(),
                        sizeId: selectedSize.value.toString()
                    }))
                .then((res) => {
                    if (res.data.res.length === 0) {
                        toast.error("Not Found... !!!")
                    } else {
                        debugger
                        var data = {
                            skip: (page - 1) * countPerPage + 1,
                            take: page * countPerPage,
                        };

                        instance
                            .post("ProductionAccounts/GetAllMasterDetails/?param1=" + res.data.res[0].id, data)
                            .then((res) => {
                                setData(res.data.res);
                                //  console.log(res.data.res);
                            })
                            .catch((err) => {
                                setData({});
                            });
                    }

                });
        }
    };

    const countPerPage = 15;
    const Search = (e) => {
        var param = $("#search").val() === undefined ? 0 : $("#search").val();
        e.preventDefault();
        var data = {
            skip: (page - 1) * countPerPage + 1,
            take: page * countPerPage,
        };

        //console.log(param)


        instance
            .post("ProductionAccounts/GetAllMasterDetails/?param1=" + param, data)
            .then((res) => {
                setData(res.data.res);
                //  console.log(res.data.res);
            })
            .catch((err) => {
                setData({});
            });
    };


    const columns = [
        { name: "ID", selector: "id", hide: 2000 },
        { name: "MID", selector: "mid", hide: 2000 },
        { name: "BuyerId", selector: "buyerid", hide: 2000 },
        { name: "seasonId", selector: "seasonId", hide: 2000 },
        { name: "colorId", selector: "colorId", hide: 2000 },
        { name: "sizeId", selector: "sizeId", hide: 2000 },
        { name: "styleId", selector: "styleId", hide: 2000 },

        { name: "Year", selector: "year", sortable: true, },
        { name: "Buyer", selector: "buyerName", sortable: true, wrap: true, grow: 3 },
        { name: "Size", selector: "sizeName", sortable: true, wrap: true, grow: 3 },
        { name: "Season", selector: "season", sortable: true, },
        { name: "Color", selector: "colorName", sortable: true, wrap: true, grow: 3 },
        { name: "Style", selector: "styleName", sortable: true, wrap: true, grow: 3 },
        { name: "Price in", selector: "uom", sortable: true, },
        { name: "FOB", selector: "fob", sortable: true, },
        { name: "CM", selector: "cm", sortable: true, },
        { name: "Wash Cost", selector: "washcost", sortable: true, },
        { name: "Print Cost", selector: "printcost", sortable: true, },
        { name: "Emb Cost", selector: "embcost", sortable: true, },
        { name: "Quiling Cost", selector: "quilingcost", sortable: true, },
        { name: "Finishing Cost", selector: "finishingcost", sortable: true, },
        { name: "Local Commission", selector: "localcom", sortable: true, },
        { name: "Foreign Commission", selector: "foreigncom", sortable: true, },
        { name: "Special Commission", selector: "specialcom", sortable: true, },
        { name: "Commercial Cost", selector: "commercialcost", sortable: true, },
        { name: "Profit", selector: "profit", sortable: true, },
        {
            name: "Action",
            width: "40",
            right: true,
            selector: (row) => (
                <ul className="list-inline m-0">
                    <li className="list-inline-item">
                        <button className="btn btn-success btn-sm rounded-0" onClick={() => handleEdit(row)} type="button" data-toggle="tooltip" data-placement="top" title="Edit"><i className="fa fa-edit"></i></button>
                    </li>
                    <li className="list-inline-item">
                    {isdeletePermit===true && (
                        <button className="btn btn-danger btn-sm rounded-0" onClick={() => handleDelete(row)} type="button" data-toggle="tooltip" data-placement="top" title="Delete"><i className="fa fa-trash"></i></button>
                    )}
                    </li>
                </ul>
            ),
            grow: 3,
        },
    ];
    const AddNew = () => {
        history.push("/Productionlanning/BWiseFOBCMEntry")
    }

    return (
        <>

            <div>
                <div className="col-md-2">
                    <button id="btnAddNew" className="btn btn-primary" type="button" onClick={AddNew}>
                        <i className="fa fa-plus-circle"></i>   Add New
                    </button>
                </div>
                <div className="card" style={{ marginTop: '20px' }}>
                    <div className="card-body">
                        <div style={{ background: "rgb(165 214 153)", paddingTop: "5px" }} className="form-row">
                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4  control-label required">Year :</label>
                                        <div className="col-md-7 ">
                                            <Controller
                                                control={control}
                                                name="year"
                                                render={({ onChange, value, label, name, ref }) => (
                                                    <Select
                                                        classNamePrefix="select"
                                                        cacheOptions
                                                        defaultOptions
                                                        styles={{
                                                            // Fixes the overlapping problem of the component
                                                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                        }}
                                                        getOptionLabel={(e) => e.label}
                                                        getOptionValue={(e) => e.value}
                                                        options={year ? year : []}
                                                        onChange={(val) =>
                                                            onChange(
                                                                (val.value, val.label),
                                                                setSelectedYear(
                                                                    {
                                                                        label: val.label,
                                                                        value: val.value,
                                                                    },

                                                                ),
                                                            )
                                                        }
                                                        value={{
                                                            label: selectedYear.label,
                                                            value: selectedYear.value,
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4  control-label required">Buyer :</label>
                                        <div className="col-md-7 ">
                                            <Controller
                                                control={control}
                                                name="buyer"
                                                render={({ onChange, value, label, name, ref }) => (
                                                    <Select
                                                        options={buyerOption}
                                                        onChange={(e) => {
                                                            onChange(e.label);
                                                            handleChangeBuyer(e.value);
                                                            // reset({season=""});
                                                            setSelectedBuyer({
                                                                label: e.label,
                                                                value: e.value,
                                                            });
                                                            setSelectedPriceOption({ label: '', value: '', });
                                                            setselectedSeason([]);
                                                            setSelectedColor([]);
                                                            setSelectedStyle([]);
                                                            setSizeOption([]);
                                                            setColorOption([]);
                                                            setSelectedSize([]);
                                                            setStyleOption([]);

                                                        }}
                                                        value={{

                                                            value: selectedBuyer.value,
                                                            label: selectedBuyer.label,
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4  control-label required">Season :</label>
                                        <div className="col-md-7 ">
                                            <Controller
                                                control={control}
                                                name="season"
                                                render={({ onChange, value, label, name, ref }) => (
                                                    <Select
                                                        classNamePrefix="select"
                                                        cacheOptions
                                                        defaultOptions
                                                        styles={{
                                                            // Fixes the overlapping problem of the component
                                                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                        }}
                                                        getOptionLabel={(e) => e.label}
                                                        getOptionValue={(e) => e.value}
                                                        options={seasonOption ? seasonOption : []}
                                                        onChange={(val) =>
                                                            onChange(
                                                                (val.value, val.label),
                                                                setselectedSeason(
                                                                    {
                                                                        label: val.label,
                                                                        value: val.value,
                                                                    },

                                                                ),
                                                                setSelectedPriceOption({ label: '', value: '', }),
                                                                setSelectedStyle({ label: "", value: "" }),
                                                                setSelectedColor([]),
                                                                setSelectedSize([]),
                                                                setStyleOption([]),
                                                                loadStyleOptions(val.value),
                                                                setSizeOption([]),
                                                                setColorOption([])
                                                            )
                                                        }
                                                        value={{
                                                            label: selectedSeason.label,
                                                            value: selectedSeason.value,
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4  control-label required">Style :</label>
                                        <div className="col-md-7 ">
                                            <Controller
                                                control={control}
                                                name="style"
                                                render={({ onChange, value, label, name, ref }) => (
                                                    <Select
                                                        classNamePrefix="select"
                                                        cacheOptions
                                                        defaultOptions
                                                        styles={{
                                                            // Fixes the overlapping problem of the component
                                                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                        }}
                                                        getOptionLabel={(e) => e.label}
                                                        getOptionValue={(e) => e.value}
                                                        options={styleOption ? styleOption : []}
                                                        onChange={(val) =>
                                                            onChange(
                                                                (val.value, val.label),
                                                                setSelectedStyle(
                                                                    {
                                                                        label: val.label,
                                                                        value: val.value,
                                                                    }),
                                                                setSelectedColor([]),
                                                                setSelectedPriceOption({ label: '', value: '', }),
                                                                setSelectedSize([]),
                                                                loadColorOptions(val.value),
                                                                setSizeOption([]),
                                                            )
                                                        }
                                                        value={{
                                                            label: selectedStyle.label,
                                                            value: selectedStyle.value,
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4  control-label required">Color :</label>
                                        <div className="col-md-7 ">
                                            <Controller
                                                control={control}
                                                name="color"
                                                render={({ onChange, value, label, name, ref }) => (
                                                    <Select
                                                        classNamePrefix="select"
                                                        cacheOptions
                                                        defaultOptions
                                                        styles={{
                                                            // Fixes the overlapping problem of the component
                                                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                        }}
                                                        getOptionLabel={(e) => e.label}
                                                        getOptionValue={(e) => e.value}
                                                        options={colorOption ? colorOption : []}
                                                        onChange={(val) =>
                                                            onChange(
                                                                (val.value, val.label),
                                                                setSelectedColor(
                                                                    {
                                                                        label: val.label,
                                                                        value: val.value,
                                                                    },

                                                                ),
                                                                setSelectedSize([]),
                                                                loadSizeOptions(val.value),
                                                                setSelectedPriceOption({ label: '', value: '', }),
                                                            )
                                                        }
                                                        value={{
                                                            label: selectedColor.label,
                                                            value: selectedColor.value,
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>


                            <div className="form-group col-md-3">
                                <div className="form-horizontal">
                                    <div className="row form-group">
                                        <label className="col-md-4  control-label required">Size :</label>
                                        <div className="col-md-7 ">
                                            <Controller
                                                control={control}
                                                name="color"
                                                render={({ onChange, value, label, name, ref }) => (
                                                    <Select
                                                        classNamePrefix="select"
                                                        cacheOptions
                                                        defaultOptions
                                                        styles={{
                                                            // Fixes the overlapping problem of the component
                                                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                                                        }}
                                                        getOptionLabel={(e) => e.label}
                                                        getOptionValue={(e) => e.value}
                                                        options={sizeOption ? sizeOption : []}
                                                        onChange={(e) => {
                                                            if (e) {
                                                                setSelectedSize(e);
                                                            } else {
                                                                setSelectedSize([])
                                                            }
                                                        }}
                                                        value={{
                                                            label: selectedSize.label,
                                                            value: selectedSize.value,
                                                        }}
                                                    />
                                                )}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6">

                                <div className="col-md-3 pull-right">
                                    <button
                                        type="button"
                                        className="btn btn-info"
                                        onClick={SearchForMaster}
                                        data-toggle="tooltip"
                                        data-placement="Search"
                                        title="Search"
                                    >
                                        <i className="fa fa-search"> </i>
                                    </button>
                                    <button
                                        type="button"
                                        className="btn btn-danger ml-3"
                                        onClick={resetForm2}
                                        data-toggle="tooltip"
                                        data-placement="Reset"
                                        title="Reset"
                                    >
                                        <i className="fa fa-repeat"> </i>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <ToastLoad />
            <div className="tab-content">
                <div className="tab-pane fade show active" id="home" style={{ marginTop: "25px" }}>
                    <h2 className="mt-2 mb-2">Buyer Wise FOB & CM List</h2>
                    <Grid container spacing={1}>
                        <Grid item xs={12}>
                            <DataTable
                                title="Process Bulletin List"
                                columns={columns}
                                data={data.items}
                                highlightOnHover
                                pagination
                                paginationServer
                                paginationTotalRows={data.totalCount}
                                paginationPerPage={countPerPage}
                                // touchScrollEnabled={true}
                                paginationComponentOptions={{
                                    noRowsPerPage: true,
                                }}
                                onChangePage={(page) => setPage(page)}
                                customStyles={customStyles}
                                noHeader={true}
                            />
                            <br />
                        </Grid>
                    </Grid>
                </div>
            </div>
        </>
    )

}
export default BWiseFobList;