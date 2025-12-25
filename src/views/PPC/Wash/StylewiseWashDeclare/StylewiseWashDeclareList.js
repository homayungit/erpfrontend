import React, { useEffect, useState, useContext, Fragment } from "react";
import DataTable from "react-data-table-component";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import $ from "jquery";
import { Controller, useForm } from "react-hook-form";
import Select from "react-select";
import Grid from "@material-ui/core/Grid";

function StylewiseWashDeclareList() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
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
        fontSize: "10px",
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

  const [data, setData] = useState({});
const [isdeletePermit,setIsdeletePermit] =useState(null);
const [buyerOption, setBuyerOption] = useState();
const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
const [styleOption, setStyleOption] = useState(null);
const [selectedStyle, setSelectedStyle] = useState([]);
const [selectedStyleList, setSelectedStyleList] = useState(null);

const [season, setSeason] = useState(null);
const [selectedSeason, setSelectedSeason] = useState({label: "", value: "" });

  const [page, setPage] = useState(1);
  const countPerPage = 15;

  const { register, control, handleSubmit, errors, reset, getValues } = useForm({
    mode: "onTouched",
});


  
  useEffect(() => {
    getItemList(0,0,0);
GetUserDeletepermission();
loadBuyerOptions();

  }, [page]);

  const loadBuyerOptions = () => {
    return instance
      .post(`Planning_unit/get_buyer_by_incharge/${
        encodeURIComponent(globalValue.userid)}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  
  const handleChangeBuyer = (value) => {
    setSelectedStyle([]);
    setStyleOption(null);
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${
        encodeURIComponent(buyer)}`)
      .then((res) => setSeason(res.data.res));
  };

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

const loadStyleOptions = (ses, cap, search) => {
  var season = ses == undefined || ses == "" ? 0 : ses;
  var captype = cap == undefined || cap == "" ? 0 : cap;

  return instance
    .post(
      `Common/get_style_buyer_season_captype/${
        encodeURIComponent(selectedBuyer.value)}/${
          encodeURIComponent(season)}/${
            encodeURIComponent(captype)}/${
              encodeURIComponent(search)}`
    )
    .then((res) => setStyleOption(res.data.res));
};

const resetForm =()=>{
  setSelectedBuyer({label:'', value:0});
  setSelectedSeason({label:'', value:0});
  setSeason([]);
  setSelectedStyle({label:'', value:0});
  setStyleOption([]);
  getItemList(0,0,0);
}



  const getItemList = async (byr, sgn,styl) => {
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

var  param1 =   byr==undefined?selectedBuyer.value=="" || undefined?0:selectedBuyer.value:byr;
var  param2 = sgn==undefined?selectedSeason.value=="" || undefined?0:selectedSeason.value:sgn;
var  param3 = styl==undefined? selectedStyle.value == null || undefined?0:selectedStyle.value:styl;

    await instance
      .post("Wash/Wsh_StyleDeclare_Grid/?param1="+
      param1 +
      "&param2=" +
      param2+
      "&param3=" +
      param3, data)
      .then((res) => {
 
        setData(res.data.res);
  
      })
      .catch((err) => {
        setData([]);
      });
  };



  
  const Search = (e) => {
    var param = $("#search").val() === undefined ? 0 : $("#search").val();
    e.preventDefault();
    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    setData([]);

    instance
      .post("Item/Str_Item_Grid/?param1=" + param, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const columns = [
    {
      name: "ID",
      selector: "id",
      sortable: true,
      hide: 2000,
    },
    {
      name: "Buyer Name",
      selector: "buyer",
      sortable: true,
    },
    {
      name: "Season",
      selector: "season",
      sortable: true,
    },
    {
      name: "Style",
      selector: "style",
      sortable: true,
    },
    {
      name: "Date",
      selector: "date",
      sortable: true,
    },
    
     
    {
      name: "Action",
      width: "20",
      right: true,
      selector: (row) => (
        <div className="pull-right">
          <ul className="list-inline m-0">
            <li className="list-inline-item">
              <button
                className="btn btn-success btn-sm rounded-0"
                onClick={() => handleEdit(row)}
                type="button"
                data-toggle="tooltip"
                data-placement="top"
                title="Edit"
              >
                <i className="fa fa-edit"></i>
              </button>
            </li>
            <li className="list-inline-item">
            {isdeletePermit===true && (
              <button
                className="btn btn-danger btn-sm rounded-0"
                onClick={() => handleDelete(row.id)}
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
        </div>
      ),
    },
  ];

  const AddNew = () => {
    history.push("/ppc/wash/style-declare");
  };


  const handleDelete = (row) => {
    debugger;
    var data = {};
    data.id = row
    // row.id = row;
    var finaldata = {...data, ...globalValue };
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
                  .post("Wash/DeleteStyleDeclare", JSON.stringify(finaldata))
                  .then((res) => getItemList()
                  )
                  .catch((error) => console.log(error))
                  .finally(toast.success("Successfully Deleted"));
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


  const handleEdit = (row) => {
    const id = row.id;
    history.push({
      pathname: "/ppc/wash/style-declare-edit/" + id,
    });
  };

  return (
    <>
        <div>
            <div className="col-md-2">
                <button id="btnAddNew" className="btn btn-primary" type="button" onClick={AddNew}>
                    <i className="fa fa-plus-circle"></i>   Add New
                </button>
            </div>
            <ToastLoad />
            <div className="card">
    <div>
      <div
        className="card-body"
        style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
      >
       
        <div className="form-row pt-2">
         

          <div className="form-group col-md-3">
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label required">Buyer:</label>
              </div>
              <div className="col-lg-7">
                <Controller
                  render={({ onChange, value }) => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={buyerOption}
                      onChange={(e) => {
                        onChange(e.label);
                        handleChangeBuyer(e.value);
                        getItemList(e.value,0,0)
                        setSelectedBuyer({
                          label: e.label,
                          value: e.value,
                        });
                        setSeason([]);
                        setSelectedSeason({ label: "", value: "" });
                        setStyleOption([]);
                        setSelectedStyle([]);
                      
                        setData([]);
                      }}
                      value={{
                        value: selectedBuyer.value,
                        label: selectedBuyer.label,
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
            <div className="form-horizontal">
              <div className="row form-group">
                <label className="col-md-4  control-label required">
                  Season :
                </label>
                <div className="col-md-7 ">
                  <Controller
                    control={control}
                    name="season"
                    render={({ onChange, value, label, name, ref }) => (
                      <Select
                        options={season}
                        onChange={(e) => {
                          onChange(e.label);
                          setSelectedSeason({
                            label: e.label,
                            value: e.value,
                          });
                          getItemList(selectedBuyer.value,e.value,0)
                          loadStyleOptions(e.value, 0, 0);
                       
                          setStyleOption([]);
                          setSelectedStyle([]);
                         
                          setData([]);
                        }}
                        value={{
                          value: selectedSeason.value,
                          label: selectedSeason.label,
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
                <label className="col-md-4  control-label required">
                  Style:
                </label>
                <div className="col-md-7">
                <Controller
                        control={control}
                        name="seasonId"
                        render={({ onChange, value, label, name, ref }) => (
                          <Select
                            options={styleOption}
                            onChange={(e) => {
                              onChange(e.label);
                              getItemList(selectedBuyer.value,selectedSeason.value,e.value)
                              setSelectedStyle({
                                label: e.label,
                                value: e.value,
                              });
                             
                            }}
                            value={{
                              value: selectedStyle.value,
                              label: selectedStyle.label,
                            }}
                          />
                        )}
                      />
                </div>
              </div>
            </div>
          </div>

          <div className="form-group col-md-3">
            <div className="pull-right" style={{ marginRight: "1.5em" }}>
              {/* <button className="btn btn-primary" onClick={loadPoList}>
                <i className="fa fa-search"> </i> Find
              </button> */}
              <button className="btn btn-danger" 
               onClick={resetForm}
              >
                <i className="fa fa-repeat"> </i> Reset
              </button>
             
            </div>
          </div>


        </div>

       
      </div>
    </div>
  </div>

            <div className="tab-content">
                <div className="tab-pane fade show active" id="home" style={{ marginTop: "25px" }}>
                    <h2 className="mt-2 mb-2">Style Declare List</h2>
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
)


 
}

export default StylewiseWashDeclareList;
