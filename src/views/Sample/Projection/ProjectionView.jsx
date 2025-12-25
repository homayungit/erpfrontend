import React, { useEffect, useState, useContext, Fragment } from "react";
import { Controller, useForm } from "react-hook-form";
import moment from "moment";
import "react-toastify/dist/ReactToastify.css";
import "font-awesome/css/font-awesome.min.css";
import { useHistory } from "react-router";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import { confirmAlert } from "react-confirm-alert";
import { Button, Modal } from "react-bootstrap";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
import Select from "react-select";
import { MTableFilterRow, MTableCell } from "material-table";
import ReportBaseURL from "src/axios/ReportUrl";

function ProjectionView() {
  const globalValue = useContext(GlobalValue);
  const history = useHistory();
  const { register, handleSubmit, errors, control, reset } = useForm({
    mode: "onTouched",
  });
  const [filters, setFilters] = useState([]);
  const [data, setData] = useState([]);
  const [styleData, setStyleData] = useState([]);
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });
  const [IsShow, setIsShow] = useState(false);
  const [fromMonth, setFromMonth] = useState();
  const [toMonth, setToMonth] = useState();
  const [allMonths, setAllMonths] = useState([]);
  const [showModalSendTo, setShowModalSendTo] = useState(false);

  const inputStyle = {
    width: "100%",
    // height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    borderRadius: "0.25rem",
    height: "30px",
    fontSize: "12px",
  };

  const filterInputStyle = {
    width: "100%",
    height: "28px",
    border: "1px solid grey",
    borderRadius: "5px",
    fontSize: "13px",
    padding: "2px",
    margin: "0px",
    boxSizing: "border-box",
    outline: "none",
  };

  useEffect(() => {
    loadBuyerOptions();
  }, []);

  const handleCloseSendTo = () => {
    setShowModalSendTo(false);
    setStyleData([]);
  };

  const loadBuyerOptions = () => {
    instance.post("Common/get_common_ho_buyer").then((res) => {
      setBuyerOption(res.data.res);
    });
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    var brandId = "0";
    instance
      .post(
        `Common/get_common_ho_season_by_buyer_brand/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brandId)}`
      )
      .then((res) => {
        setSeasonOption(res.data.res);
      });

    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption(null);
  };

  const handleChangeSeason = (season) => {
    debugger;
    var buyer = selectedBuyer.value;
    var brandId = "0";
    var yearId = "0";

    instance
      .post(
        `Common/get_common_ho_style_by_buyer_brand_year_season/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          yearId
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        console.log(res.data.res);
        setStyleOption(res.data.res);
      });
  };

  const filteredData = data.filter((row) =>
    Object.keys(filters).every((key) =>
      row[key].toLowerCase().includes(filters[key].toLowerCase())
    )
  );

  const handleFilterChange = (field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));

    setTimeout(() => {
      document.getElementById(field).focus();
    }, 0);
  };

  var columns = [
    {
      title: "SL",
      field: "sl",
      width: "20px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      filtering: false,
    },
    {
      title: "Buyer",
      field: "buyer",
      filtering: false,
    },
    {
      title: "Brand",
      field: "brand",
      filtering: false,
    },
    // {
    //   title: "Season",
    //   field: "season",
    //   filtering: false,
    // },
    {
      title: "months-year",
      field: "months",
      // hidden: type == "StyleWise" ? false : true,
      filterComponent: () => (
        <input
          type="text"
          id="months"
          value={filters.months}
          onChange={(e) => handleFilterChange("months", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: {
        width: "30px",
        maxWidth: "30px",
        minWidth: "30px",
        color: "black",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "break-word",
        textAlign: "center",
      },
      headerStyle: {
        width: "30px",
        maxWidth: "30px",
        minWidth: "30px",
      },
    },
    // {
    //   title: "total Style",
    //   field: "totalStyle",
    //   filtering: false,
    // },
    {
      title: "total Qty",
      field: "totalQty",
      filtering: false,
    },
    {
      title: "total Svm",
      field: "totalSvm",
      filtering: false,
    },
    // {
    //   title: "Action",
    //   field: "actions",
    //   sorting: false,
    //   filtering: false,
    //   render: (rowData) => (
    //     <button
    //       onClick={() => loadStyleData(rowData)}
    //       style={{
    //         backgroundColor:
    //           parseInt(rowData.btnColor) == 1 ? "#FF8040" : "#1976d2",
    //         color: "white",
    //         border: "none",
    //         padding: "6px 12px",
    //         borderRadius: "4px",
    //         cursor: "pointer",
    //         fontSize: "11PX",
    //         minHeight: "28px",
    //       }}
    //     >
    //       SHOW STYLE DETAILS
    //     </button>
    //   ),
    //   cellStyle: {
    //     textAlign: "center",
    //     width: "100px",
    //   },
    //   headerStyle: {
    //     textAlign: "center",
    //     width: "100px",
    //   },
    // },
  ];

  var styleDtlcolumns = [
    {
      title: "SL",
      field: "sl",
      width: "20px",
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      filtering: false,
    },
    {
      title: "Style",
      field: "StyleName",
      filtering: false,
    },
    {
      title: "GMT Item",
      field: "GmtItem",
      filtering: false,
    },
    {
      title: "Sample Type",
      field: "SampleTypeName",
      filtering: false,
    },
    {
      title: "quantity",
      field: "totalQty",
      filtering: false,
    },
    {
      title: "total Qty",
      field: "totalQty",
      filtering: false,
    },
  ];

  const loadData = async () => {
    debugger;
    var vFromMonth = fromMonth;
    var vToMonth = toMonth;
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value || "0";
    var styleid = selectedStyle.label || "0";

    if (vFromMonth && vToMonth && buyerid) {
      return await instance
        .post(
          `sample/get_ho_smp_projection_data/${encodeURIComponent(
            vFromMonth
          )}/${encodeURIComponent(vToMonth)}/${encodeURIComponent(
            buyerid
          )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(styleid)}`
        )
        .then((res) => {
          debugger;
          var dt = res.data.res;
          if (dt) {
            var newData = JSON.parse(dt);
            setData(newData);
          } else {
            toast.error(`Data not found`);
          }
        });
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  const loadStyleData = async (row) => {
    debugger;
    setStyleData([]);
    var monthId = row.MonthId;
    var yearId = row.YearId;
    var buyerid = row.BuyerId;
    var brandId = row.BrandId;
    var seasonid = row.SeasonId;
    var styleid = selectedStyle.label ? selectedStyle.label : "0";

    data.map((e) => {
      if (parseInt(e.tableData.id) == parseInt(row.tableData.id)) {
        e.btnColor = 1;
      } else {
        e.btnColor = 0;
      }
    });

    return await instance
      .post(
        `sample/get_ho_smp_projection_style_data/${encodeURIComponent(
          monthId
        )}/${encodeURIComponent(yearId)}/${encodeURIComponent(
          buyerid
        )}/${encodeURIComponent(brandId)}/${encodeURIComponent(
          seasonid
        )}/${encodeURIComponent(styleid)}`
      )
      .then((res) => {
        debugger;
        var dt = res.data.res;
        if (dt) {
          var newData = JSON.parse(dt);
          setStyleData(newData);
          setShowModalSendTo(true);
        } else {
          toast.error(`Styled details data not found`);
        }
      });
  };

  const resetForm = (e) => {
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });
    loadBuyerOptions();
    setData([]);
    setStyleData([]);
    setFromMonth("");
    setToMonth("");
  };

  const handleViews = () => {
    var buyerid = selectedBuyer.value;

    if (buyerid && fromMonth && toMonth) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "Sample/Projection/Projection.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        "&FromMonth=" +
        fromMonth +
        "&ToMonth=" +
        toMonth +
        "&BuyerId=" +
        buyerid;

      //Create a dynamic iframe here and append this to div tag
      var iframe =
        '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
        src +
        '" allowfullscreen></iframe>';
      window.open(src, "_blank");
      window.focus();
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  return (
    <div>
      <ToastLoad />
      <div
        className="row"
        style={{
          backgroundColor: "#80D8C3",
          paddingTop: "10px",
          borderRadius: "4px",
        }}
      >
        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-4 control-label required">
                From Month :
              </label>
              <div className="col-md-8 ">
                <input
                  type="month"
                  style={inputStyle}
                  name="fromMonth"
                  value={fromMonth}
                  onChange={(e) => {
                    debugger;
                    setFromMonth(e.target.value);
                    setData([]);
                    setStyleData([]);
                  }}
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-4 control-label required">
                To Month :
              </label>
              <div className="col-md-8">
                <input
                  type="month"
                  style={inputStyle}
                  name="toMonth"
                  value={toMonth}
                  onChange={(e) => {
                    debugger;
                    setToMonth(e.target.value);
                    setData([]);
                    setStyleData([]);
                  }}
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="form-group col-md-3">
          <div className="row">
            <div className="col-md-4 text-right">
              <label className="control-label required">Buyer:</label>
            </div>
            <div className="col-md-8">
              <Controller
                render={() => (
                  <Select
                    styles={{
                      menu: (provided) => ({ ...provided, zIndex: 9999 }),
                    }}
                    options={buyerOption}
                    onChange={(e) => {
                      setSeasonOption([]);
                      // handleChangeBuyer(e.value);
                      setSelectedBuyer({ label: e.label, value: e.value });

                      setSelectedStyle({ label: "", value: 0 });
                      setStyleOption([]);
                      setSelectedStyle({ label: "", value: 0 });
                      setData([]);
                      setStyleData([]);
                    }}
                    value={{
                      value: selectedBuyer.value,
                      label: selectedBuyer.label,
                    }}
                  />
                )}
                name="buyerid"
                control={control}
                ref={register({ required: true })}
              />
            </div>
          </div>
        </div>
        {/* <div className="form-group col-md-2">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-4 control-label required">Season:</label>
              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={seasonOption}
                      onChange={(e) => {
                        setSelectedSeason({
                          label: e.label,
                          value: e.value,
                        });

                        setStyleOption([]);
                        setSelectedStyle({ label: "", value: 0 });
                        handleChangeSeason(e.value);
                        setData([]);
                        setStyleData([]);
                      }}
                      value={{
                        value: selectedSeason.value,
                        label: selectedSeason.label,
                      }}
                    />
                  )}
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div>
        <div className="form-group col-md-2">
          <div className="form-horizontal">
            <div className="row form-group">
              <label className="col-md-4 control-label">Style:</label>
              <div className="col-md-8 ">
                <Controller
                  control={control}
                  name="seasonid"
                  render={() => (
                    <Select
                      styles={{
                        menu: (provided) => ({ ...provided, zIndex: 9999 }),
                      }}
                      options={styleOption}
                      onChange={(e) => {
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
                  ref={register}
                />
              </div>
            </div>
          </div>
        </div> */}
        <div className="col-md-3 d-flex justify-content-end">
          <button
            type="button"
            className="btn btn-info"
            onClick={() => {
              loadData();
            }}
            style={{
              height: "35px",
              paddingTop: "5px",
              borderRadius: "4px",
            }}
          >
            <i className="fa fa-search"></i>View
          </button>{" "}
          <button
            className="btn btn-primary"
            style={{
              height: "35px",
              paddingTop: "5px",
              borderRadius: "4px",
            }}
            onClick={() => handleViews()}
          >
            <i class="fa fa-eye" aria-hidden="true"></i> Show Report
          </button>
          <button
            style={{
              height: "35px",
              paddingTop: "5px",
              borderRadius: "4px",
            }}
            type="button"
            className="btn btn-danger"
            onClick={resetForm}
          >
            <i className="fa fa-repeat"></i>Reset
          </button>
        </div>

        {data?.length > 0 && (
          <MaterialTable
            title="Mahedi Test"
            // onSelectionChange={(row) => onSelectList(row)}
            columns={columns}
            data={filteredData}
            icons={tableIcons}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
              selection: false,
              paging: false,
              toolbar: false,
              search: false,
              filtering: true,
              tableLayout: "fixed",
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
                zIndex: 1000,
              },
              cellStyle: {
                color: "black",
                height: "10px",
                width: "10%",
                // padding: "2px",
                padding: "0px 4px",
                textAlign: "center",
              },
              rowStyle: {
                fontSize: "13px",
                border: "none",
                height: "10px",
                width: "10%",
                padding: "0px",
                textAlign: "center",
              },
              rowStyle: (rowData) => {
                const index =
                  rowData && rowData.tableData ? rowData.tableData.id : -1;
                return {
                  backgroundColor:
                    index !== -1 && index % 2 === 0 ? "#E3F2FD" : "#FAFAFA",
                  color: "white",
                  fontSize: "13px",
                  height: "30px",
                  padding: "5px",
                  textAlign: "center",
                };
              },
              filterCellStyle: {
                position: "sticky",
                top: 20,
                background: "#f5f5f5",
                zIndex: 999,
              },
              maxWidth: "900px",
              minWidth: "900px",
              maxBodyHeight: "600px",
              minBodyHeight: "300px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
            }}
            components={{
              Cell: (props) => (
                <MTableCell
                  {...props}
                  style={{
                    padding: "4px 4px",
                    height: "24px",
                    textAlign: "center",
                    fontSize: "13px",
                  }}
                />
              ),
            }}
          />
        )}
      </div>

      {/* ------------Delivery Modal------------------------------------ */}
      <Modal
        size="xl"
        show={showModalSendTo}
        onHide={() => handleCloseSendTo()}
        // backdrop="static"
        keyboard={false}
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;
            <b>STYLE DETAILS</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ marginTop: "8px" }}>
          <MaterialTable
            // title="PACKING DETAILS"
            // title=""
            title={false}
            // onSelectionChange={(row) => onSelectList(row)}
            columns={styleDtlcolumns}
            data={styleData}
            icons={tableIcons}
            style={{
              whiteSpace: "pre",
              overflowY: "auto",
              textOverflow: "ellipsis",
            }}
            options={{
              paging: false,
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
                textAlign: "left",
              },
              cellStyle: {
                backgroundColor: "white",
                color: "black",
                height: "10px",
                width: "10%",
                padding: "1px",
                textAlign: "left",
              },
              rowStyle: {
                fontSize: "13px",
                border: "none",
                height: "10px",
                width: "10%",
                padding: "1px",
                textAlign: "left",
              },
              width: "900px",
              maxBodyHeight: "300px",
              minBodyHeight: "300px",
              overflowY: "inherit",
              actionsColumnIndex: -1,
              addRowPosition: "first",
              selection: false,
            }}
          />
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => handleCloseSendTo()}
            style={{ borderRadius: "4px", fontSize: "12px" }}
          >
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default ProjectionView;
