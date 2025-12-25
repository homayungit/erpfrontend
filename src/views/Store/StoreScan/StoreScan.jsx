import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";

function StoreScan() {
  const [scancode, setScancode] = useState(null);
  const [data, setData] = useState([]);
  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control } = useForm({
    mode: "onTouched",
  });

  const resetForm = (e) => {
    setScancode("");
    setData([]);
  };

  var columns = [
    {
      width: "2%",
      title: "SL",
      field: "sl",
      render: (rowData) => rowData.tableData.id + 1,
    },
    {
      title: "Rack",
      field: "RackName",
      cellStyle: {
        backgroundColor: "#73C7C7",
        fontWeight: "800",
      },
      defaultGroupOrder: 0,
      defaultGroupSort: "asc",
    },
    {
      title: "Position",
      field: "PositionName",
      defaultGroupOrder: 1,
      defaultGroupSort: "asc",
    },
    {
      title: "LevelLabel",
      field: "LevelName",
      defaultGroupOrder: 2,
      defaultGroupSort: "asc",
    },
    {
      title: "Bin",
      field: "BinName",
      cellStyle: {
        backgroundColor: "#EDF4C2",
        fontWeight: "800",
      },
      defaultGroupOrder: 3,
      defaultGroupSort: "asc",
    },
    {
      title: "Buyer",
      field: "BuyerName",
    },
    {
      title: "Season",
      field: "SeasonName",
    },
    // {
    //   title: "Style",
    //   field: "Style",
    // },
    {
      title: "Item",
      field: "ItemName",
    },
    {
      title: "Item Code",
      field: "Pdm_ItemCode",
    },
    {
      title: "Roll No",
      field: "RollNo",
    },
    {
      title: "Roll Color",
      field: "RollColor",
    },
    {
      title: "Roll Qty",
      field: "RollQty",
    },
    {
      title: "Roll Width",
      field: "RollWidth",
    },
    {
      title: "Location",
      field: "LocationCode",
    },
    {
      title: "Invoice",
      field: "Invoice",
    },
    {
      title: "Consignment",
      field: "Consignment",
    },
    // {
    //   title: "Bell No",
    //   field: "BellNo",
    // },
    {
      title: "Lot No",
      field: "LotNo",
    },
    {
      title: "Supplier",
      field: "Supplier",
    },
  ];

  const GetStoreData = async () => {
    debugger;
    var status = "";

    if (scancode) {
      if (scancode.match(/^RK-.*$/)) {
        status = "GET_RACK";
      } else if (scancode.match(/^PS-.*$/)) {
        status = "GET_POSITION";
      } else if (scancode.match(/^LV-.*$/)) {
        status = "GET_LEVEL";
      } else if (scancode.match(/^BN-.*$/)) {
        status = "GET_BIN";
      } else {
        status = "GET_NOTHING";
      }

      instance
        .post(
          `Store/get_store_scan/${encodeURIComponent(
            scancode
          )}/${encodeURIComponent(status)}`
        )
        .then((res) => {
          var result = JSON.parse(res.data.res);

          if (result !== null) {
            setData(result);
          } else {
            toast.error(`Data not found`);
          }
        });
    } else {
      toast.error(`Please enter scan code`);
    }
  };

  return (
    <>
      <ToastLoad />
      <div className="form-row">
        <div className="form-row col-md-4">
          <div className="form-group col-md-12 mt-2">
            <div className="row">
              <div
                className="col-lg-3 text-right"
                style={{ color: "black", fontWeight: "bold" }}
              >
                <label className="control-label required">Enter Code: </label>
              </div>
              <div className="col-lg-9">
                <input
                  type="text"
                  style={inputStyle}
                  name="scancode"
                  id="scancode"
                  value={scancode}
                  onChange={(e) => {
                    setScancode(e.target.value);
                  }}
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="form-group col-md-8">
          <div className="pull-left" style={{ marginRight: "1.5em" }}>
            <button
              className="btn btn-outline-primary"
              style={{ borderRadius: "4px" }}
              onClick={() => {
                setData([]);
                GetStoreData();
              }}
            >
              <i className="fa fa-search"> </i> View
            </button>
            <button
              className="btn btn-outline-danger"
              style={{ borderRadius: "4px" }}
              onClick={resetForm}
            >
              <i className="fa fa-repeat"> </i> Reset
            </button>
          </div>
        </div>
      </div>
      {data.length > 0 && (
        <MaterialTable
          title="Mahedi"
          columns={columns}
          data={data}
          icons={tableIcons}
          style={{
            whiteSpace: "pre",
            overflowY: "auto",
            textOverflow: "ellipsis",
          }}
          options={{
            paging: false,
            selection: false,
            toolbar: false,
            grouping: true,
            defaultExpanded: true,
            headerStyle: {
              height: 10,
              width: "10%",
              position: "sticky",
              top: "0",
              backgroundColor: "#066791",
              color: "#fff",
              fontSize: "12px",
              fontWeight: "bold",
              textTransform: "Uppercase",
              padding: "2px",
              textAlign: "center",
            },
            cellStyle: {
              backgroundColor: "white",
              color: "black",
              height: "10px",
              width: "10%",
              padding: "1px",
              textAlign: "center",
            },
            rowStyle: {
              fontSize: "13px",
              border: "none",
              height: "10px",
              width: "10%",
              padding: "1px",
              textAlign: "center",
            },
            width: "900px",
            maxBodyHeight: "650px",
            minBodyHeight: "650px",
            overflowY: "inherit",
            actionsColumnIndex: -1,
            addRowPosition: "first",
          }}
        />
      )}
    </>
  );
}

export default StoreScan;
