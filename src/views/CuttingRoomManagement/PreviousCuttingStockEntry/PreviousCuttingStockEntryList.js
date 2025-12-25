import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import $, { error } from "jquery";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Grid from "@material-ui/core/Grid";
import Select from "react-select";

// require("./Customstyles.css");

function PreviousCuttingStockEntryList() {
  const [data, setData] = useState({});
  const [po, setPo] = useState(null);
  const [selectedPo, setSelectedPo] = useState({
    label: "",
    value: "",
  });
  const [isdeletePermit,setIsdeletePermit] =useState(null);


  const [page, setPage] = useState(1);

  // const [buyerOption, setBuyerOption] = useState();
  // const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  // const [styleOption, setStyleOption] = useState([])
  // const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" })
  // const [season, setSeason] = useState(null);
  // const [selectedSeason, setSelectedSeason] = useState({ label: "", value: "" });
  // const [colorOption, setColorOption] = useState(null);
  // const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  // const [poOption, setPoOption] = useState(null);
  // const [selectedPo, setSelectedPo] = useState([]);
  // const [selectedPoList, setSelectedPoList] = useState(null);
  // const [selectedPoNameList, setSelectedPoNameList] = useState(null);
  // const [reqOption, setReqOption] = useState();
  // const [selectedReq, setSelectedReq] = useState({ label: "", value: "" });

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );
  const countPerPage = 15;
  useEffect(() => {
    loadPoSearch();
    getGridList(0);
    GetUserDeletepermission();
  }, [page]);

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

  const loadPoSearch = () => {
    return instance
      .post("Common/get_lay_Previous_Cutting_Stock_Search_Po")
      .then((res) => {
        setPo(res.data.res);
      });
  };

  const handleDelete = (row) => {
    debugger;
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
      layprodmasterid: 0,
      po: row.po,
      color: row.color,
      size: row.size,
      qty: 0,
      active: 0,
      fabricitem: row.fabricitem,
      ...globalValue,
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
                  .post(
                    "PreviousCuttingStock/DeletePreviousCuttingStock",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
                      setTimeout(function () {
                        getGridList();
                      }, 1200);
                    }
                  })
                  .catch((error) => console.log(error))
                  .finally();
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

  const handleEdit = (id) => {
    history.push({
      pathname: "/PreviousCutting/previous-cutting-stock-entry-edit/" + id,
    });
  };

  const getGridList = async (PoNo) => {
    debugger;
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };
    debugger;

    var param1 =
      PoNo == undefined
        ? selectedPo.label == "" || undefined
          ? 0
          : selectedPo.label
        : PoNo;

    // var param2 = sgn == undefined ? selectedSeason.value == "" || undefined ? 0 : selectedSeason.value : sgn;
    // var param3 = styl == undefined ? selectedStyle.value == "" || undefined ? 0 : selectedStyle.value : styl;
    // var param4 = reqno == undefined ? selectedReq.value == "" || undefined ? 0 : selectedStyle.value : reqno;
    // var param4 = globalValue.userid;

    await instance
      .post(
        "PreviousCuttingStock/Previous_Cut_Stock_Grid/?param1=" + param1,
        data
      )
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });

    // await instance
    // .post(
    //     "Laycutting/Cut_Lay_Prod_Grid/?param1=" +
    //     param1 +
    //     "&param2=" +
    //     param2 +
    //     "&param3=" +
    //     param3 +
    //     "&param4=" +
    //     param4,
    //     data
    // )
    // .then((res) => {
    //     setData(res.data.res);
    // })
    // .catch((err) => {
    //     setData({});
    // });
  };

  const resetForm = (e) => {
    selectedPo.value = "";
    selectedPo.label = "";
    loadPoSearch();
    getGridList(0);
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "20px",
      },
    },
    headCells: {
      style: {
        fontSize: "12px",
        fontWeight: "300",
        textTransform: "uppercase",
        backgroundColor: "#3c8dbc",
        color: "#FFF",
      },
    },
    cells: {
      style: {
        fontSize: "13px",
      },
    },
  };

  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    instance
      .post("ProductionAccounts/GetAllMasterDetails/?param1=" + param, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData({});
      });
  };

  const columns = [
    {
      name: "Action",
      //  width: "60",
      right: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              disabled={row.isapproved == 1 ? true : false}
              className="btn btn-success btn-sm rounded-0"
              onClick={() => handleEdit(row.id)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >
              <i className="fa fa-edit"></i>
            </button>
            {/* </li> */}
            {/* <li className="list-inline-item"> */}
            {isdeletePermit===true && (
            <button
              disabled={row.isapproved == 1 ? true : false}
              className="btn btn-danger btn-sm rounded-0"
              onClick={() => handleDelete(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Delete"
            >
              <i className="fa fa-trash"></i>
            </button>
            )}
          </li>
        </ul>
      ),
      grow: 3,
    },
    { name: "ID", selector: "id", hide: 2000 },
    { name: "LayProdMasterId", selector: "layprodmasterid", hide: 2000 },
    { name: "Active", selector: "active", hide: 2000 },
    { name: "IsApproved", selector: "IsApproved", hide: 2000 },
    //{ name: "Fabric Item", selector: "fabricitem", width: "300px", sortable: true,grow: 3 },
    {
      name: "Fabric Item",
      selector: "fabricitem",
      width: "300px",
      sortable: true,
      grow: 3,
    },
    { name: "PO No", selector: "po", sortable: true, grow: 3 },
    { name: "Color", selector: "color", sortable: true, grow: 3 },
    { name: "Size", selector: "size", sortable: true, grow: 3 },
    { name: "Quantity", selector: "qty", sortable: true, grow: 3 },

   
  ];

  const AddNew = () => {
    history.push("/PreviousCutting/previous-cutting-stock-entry");
  };

  return (
    <>
      <div className="card">
        <div>
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label required">PO NO:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={po}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedPo({
                              label: e.label,
                              value: e.value,
                            });
                            getGridList(e.label);
                          }}
                          value={{
                            value: selectedPo.value,
                            label: selectedPo.label,
                          }}
                        />
                      )}
                      name="po"
                      control={control}
                    />
                  </div>
                </div>
              </div>

              <div className="form-group col-md-1">
                <button
                  type="button"
                  className="btn btn-danger ml-3"
                  onClick={resetForm}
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

      <div>
        <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div>
        <ToastLoad />
        <div className="tab-content">
          <div
            className="tab-pane fade show active"
            id="home"
            style={{ marginTop: "25px" }}
          >
            <h2 className="mt-2 mb-2">Previous Cutting Stock List</h2>
            <Grid container spacing={1}>
              <Grid item xs={12}>
                <DataTable
                  title="Previous Cutting Stock List"
                  columns={columns}
                  data={data.items}
                  highlightOnHover
                  pagination
                  paginationServer
                  paginationTotalRows={data.totalCount}
                  paginationPerPage={countPerPage}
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
      </div>
    </>
  );
}
export default PreviousCuttingStockEntryList;
