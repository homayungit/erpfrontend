import React, { useContext, useEffect, useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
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
import makeAnimated from "react-select/animated";
import { Button, Modal } from "react-bootstrap";
import $ from "jquery";
import {
  BulkDataToStringFn,
  BulkDataToStringFnCustom,
  RoundValueFn,
} from "src/CommonFunction";
require("./styles.css");
// import { withStyles } from 'material-ui/styles';

function StrOpeningStockEdit() {
  const nodeRef = useRef(null);
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const backToList = () => {
    history.goBack();
    reset();
  };
  const { buyerId, seasonId, style, receiveDate } = useParams();

  const [data, setData] = useState([]);
  const [newData, setNewData] = useState([]);

  useEffect(() => {
    GetByID(buyerId, seasonId, style, receiveDate);
  }, [buyerId]);

  const GetByID = async (buyerId, seasonId, style, receiveDate) => {
    debugger;
    return instance
      .post(
        `Grn/get_Opening_stock_by_buyer_season_style/${
          encodeURIComponent(buyerId)}/${
            encodeURIComponent(seasonId)}/${
              encodeURIComponent(style)}/${
                encodeURIComponent(receiveDate)}`
      )
      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        setData(result);
      });
  };

  const schema = Yup.object().shape({
    id: Yup.string(),
    storename: Yup.string().required("Store name is required"),
    storetypeid: Yup.string(),
    remarks: Yup.string(),
  });

  const { register, control, handleSubmit, errors, reset } = useForm({
    resolver: yupResolver(schema),
  });

  const resetForm = (e) => {};

  var columns = [
    { title: "id", field: "id", hidden: true },

    {
      title: "SL",
      field: "sl",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
    },
    {
      title: "Style",
      field: "style",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.style}
            key={props.sl}
            onChange={(e) => {
              props.style = e.target.value;
            }}
          />
        );
      },
    },

    {
      title: "Item Name",
      field: "itemname",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.itemname}
            key={props.sl}
            onChange={(e) => {
              props.itemname = e.target.value;
            }}
          />
        );
      },
    },

    {
      title: "PDM/Item Code",
      field: "pdm_itemcode",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.pdm_itemcode}
            key={props.sl}
            onChange={(e) => {
              props.pdm_itemcode = e.target.value;
            }}
          />
        );
      },
    },

    {
      title: "Description",
      field: "description",
      width: "30%",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.description}
            key={props.sl}
            onChange={(e) => {
              props.description = e.target.value;
            }}
          />
        );
      },
    },
    {
      title: "ROLL COLOR",
      field: "rollcolor",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.rollcolor}
            key={props.sl}
            onChange={(e) => {
              props.rollcolor = e.target.value;
            }}
          />
        );
      },
    },

    {
      title: "UOM",
      field: "uom",
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.uom}
            key={props.sl}
            onChange={(e) => {
              props.uom = e.target.value;
            }}
          />
        );
      },
    },

    {
      title: "ROLL QTY(yds)",
      field: "rollqty",
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={parseFloat(props.rollqty).toFixed(3)}
            key={props.sl}
            onChange={(e) => {
              props.rollqty = e.target.value;
            }}
          />
        );
      },
    },
    {
      title: "Roll No",
      field: "totalroll",
      // length:5,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={parseFloat(props.totalroll).toFixed(3)}
            key={props.sl}
            onChange={(e) => {
              props.totalroll = e.target.value;
            }}
          />
        );
      },
    },
    {
      title: "Unit Price",
      field: "unitprice",
      // length:5,
      render: (props, olddata) => {
        return (
          <input
            type="number"
            style={inputStyle}
            defaultValue={parseFloat(props.unitprice).toFixed(3)}
            key={props.sl}
            onChange={(e) => {
              props.unitprice = e.target.value;
            }}
          />
        );
      },
    },
    {
      title: "Remarks",
      field: "comments",
      // length:5,
      render: (props, olddata) => {
        return (
          <input
            type="text"
            style={inputStyle}
            defaultValue={props.comments}
            key={props.sl}
            onChange={(e) => {
              props.comments = e.target.value;
            }}
          />
        );
      },
    },
  ];

  const handleRowDelete = (id, resolve) => {
    debugger;
    return instance.post(`Grn/delete_opening_stock_by_id/${
      encodeURIComponent(id)}`).then((res) => {
      GetByID(buyerId, seasonId, style, receiveDate);
    });
  };

  const postAllData = (e) => {
    e.preventDefault();

    var DetailArray = [];

    data.forEach((elecment) => {
      if (elecment.tableData.checked == true) {
        DetailArray.push({
          id: elecment.id,
          style: elecment.style,
          rollcolor: elecment.rollcolor,
          itemname: elecment.itemname,
          pdm_itemcode: elecment.pdm_itemcode,
          description: elecment.description,
          uom: elecment.uom,
          rollqty: elecment.rollqty,
          totalroll: elecment.totalroll,
          consignment: "0",
          invoice: "0",
          locationcode: "0",
          unitprice: elecment.unitprice,
          active: 1,
          comments: elecment.comments,
        });
      }
    });

    var counter = 0;
    var fdata = {
      detailData: DetailArray,
      buyerId: data[0].BuyerId,
      seasonId: data[0].seasonId,
      supplierId: 0,
      active: 1,
      id: 0,
      isCheck: 2,

      ...globalValue,
    };

    instance
      .post("Grn/Str_OpeningStock_Insert", JSON.stringify(fdata))
      .then((res) => {
        var delayInMilliseconds = 2000; //1 second
        toast.success("Successfully saved");
        setTimeout(function () {
          backToList();
          setData([]);
        }, delayInMilliseconds);
      })
      .catch((error) => console.log(error));

    setData([]);
    $(".ant-upload-list-item-card-actions-btn").trigger("click");
    resetForm();
  };

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    color: "black",
  };

  return (
    <>
      <ToastLoad />
      {/* {data.length > 0 || newData.length>0?( */}
      {data.length > 0 || newData.length > 0 ? (
        <div>
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <MaterialTable
                icons={tableIcons}
                title="Opening Item List"
                nodeRef={nodeRef}
                columns={columns}
                data={data}
                // parentChildData={(row, data) => data.find(a => a.rollcolor === row.rollcolor)}
                options={{
                  filtering: true,
                  selection: true,

                  paging: false,

                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    height: 10,

                    fontSize: "12px",
                    textAlign: "center",
                  },
                  cellStyle: {
                    position: "sticky",
                    color: "#000000",
                    height: 25,
                    textAlign: "center",
                    fontWeight: "boalder",
                  },

                  rowStyle: {
                    height: 25,
                    padding: 2,
                  },

                  width: "600px",
                  maxBodyHeight: "600px",
                  overflowY: "inherit",
                  overflowX: "inherit",
                  actionsColumnIndex: -1,
                  addRowPosition: "first",
                }}
                editable={{
                  onRowDelete: (deleteData) =>
                    new Promise((resolve, reject) => {
                      setTimeout(() => {
                        handleRowDelete(deleteData.id, resolve);
                        resolve();
                      }, 700);
                    }),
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
                    //  onClick={postAllData}
                    onClick={postAllData}
                    // disabled={planned === 0 ? false : true}
                  >
                    {" "}
                    <i className="fa fa-floppy-o "></i>
                    Submit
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
      ) : null}
    </>
  );
}

export default StrOpeningStockEdit;
