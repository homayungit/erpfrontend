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

function ColorList() {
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
const [itemColorData, setItemColorData] = useState([]);
const [selectedItemColor, setSelectedItemColor] = useState({
  label: "",
  value: 0,
});


  const [page, setPage] = useState(1);
  var countPerPage = 15;

  const { register, control, handleSubmit, errors, reset, getValues } = useForm({
    mode: "onTouched",
});
  
  useEffect(() => {
 
    getItemList('0','0');
GetUserDeletepermission();
loadBuyerOptions();

  }, [page]);

  const loadBuyerOptions = () => {
    return instance
      .post(`Planning_unit/get_buyer_by_incharge/${
        encodeURIComponent(globalValue.userid)}`)
      .then((res) => setBuyerOption(res.data.res));
  };

  
  const loadColor = (buyer) => {
    instance
      .post(`Common/get_itemcolor/${encodeURIComponent(buyer)}`)
      .then((res) => setItemColorData(res.data.res));

    setSelectedItemColor({ label: "", value: 0 });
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

const handleChangeBuyer = (value) => {
  // setSelectedStyle([]);
  // setStyleOption(null);
  var buyer = value;
  instance
    .post(`Common/buyerwiseseason/${
      encodeURIComponent(buyer)}`)
    .then((res) => 
    console.log("")
    // setSeason(res.data.res)
    );
};


  const getItemList = async (buyer, color) => {
  

    var  param1 =   buyer==undefined ||  buyer==0?selectedBuyer.value=="" || undefined?0:selectedBuyer.value:buyer;
    var  param2 = color==undefined || color==0?selectedItemColor.value=="" || undefined?0:selectedItemColor.value:color;


    var data = {
      skip: (page - 1) * countPerPage + 1,
      take: page * countPerPage,
    };

    await instance
      .post("Item/Str_ItemColor_Grid/?param1=" +
      param1 +
      "&param2=" +
      param2,
      data)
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
      .post("Item/Str_ItemColor_Grid/?param1=" + param, data)
      .then((res) => {
        setData(res.data.res);
      })
      .catch((err) => {
        setData([]);
      });
  };

  const resetForm =()=>{
    setPage(()=>1);
    countPerPage = 15;
    setSelectedBuyer({label:'', value:0});
    setSelectedItemColor({label:'', value:0});
    setItemColorData([]);
    getItemList('0','0');
   
    
   
  }
  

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
      name: "Color Name",
      selector: "colorname",
      sortable: true,
    },
    {
      name: "Similar Color",
      selector: "similarColor",
      sortable: true,
    },
    {
      name: "Remarks",
      selector: "remarks",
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
        </div>
      ),
    },
  ];

  const AddNew = () => {
    history.push("/store/setup/color/color-create");
  };

  const handleDelete = (row) => {
    //debugger;
    var finaldata = { ...row, ...globalValue };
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
                  .post("Item/Str_ItemColor_Insert", JSON.stringify(finaldata))
                  .then((res) => getItemList('0','0')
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
      pathname: "/store/setup/color/color-edit/" + id, 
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
                <label className="control-label">Buyer:</label>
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
                        getItemList(e.value,'0');
                        loadColor(e.value);
                        setSelectedBuyer({
                          label: e.label,
                          value: e.value,
                        });
                  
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
            <div className="row">
              <div className="col-lg-4 text-right">
                <label className="control-label">Color:</label>
              </div>
              <div className="col-lg-7">
              <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({ ...provided, zIndex: 9999 }),
                        }}
                        options={itemColorData}
                        onChange={(e) => {
                          getItemList(selectedBuyer.value,e.value);
                          // loadColor(selectedBuyer.value);
                          setSelectedItemColor({
                            label: e.label,
                            value: e.value,
                          });
                          
                        }}
                        value={{
                          value: selectedItemColor.value,
                          label: selectedItemColor.label,
                        }}
                      />
                    )}
                    name="itemcolorid"
                    control={control}
                    ref={register({ required: true })}
                  />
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
                    <h2 className="mt-2 mb-2">Fabric Color List</h2>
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

export default ColorList;
