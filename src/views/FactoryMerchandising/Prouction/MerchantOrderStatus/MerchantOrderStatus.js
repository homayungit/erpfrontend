import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import ReportBaseURL from "src/axios/ReportUrl";




function MerchantOrderStatus() {

   const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "20px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const filterInputStyle = {
    width: "100%",
    height: "30px",
    //width: '70px',
    border: "1px solid grey",
    borderRadius: "5px",
    fontSize: "14px",
    padding: "5px",
    boxSizing: "border-box",
    outline: "none",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    { mode: "onTouched" }
  );

  const backToList = () => {
    history.goBack();
    reset();
  };

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });
  const [data, setSetData] = useState([]);
  const [filters, setFilters] = useState([]);
  const globalValue = useContext(GlobalValue);
  const [fromdate, setFromDate] = useState(null);
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });
  const [seasonOption, setSeasonOption] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });
  const [styleOption, setStyleOption] = useState(null);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });
  const [poOption, setPoOption] = useState();
  const [selectedPo, setSelectedPo] = useState({ label: "", value: 0 });
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });
  const [colorOption, setColorOption] = useState();

  useEffect(() => {
    loadBuyerOptions();
    getDate();
    loadCompany();
  }, []);

  const DefineColor = (pType) => {
    var vColor = "";

    if (pType === "Not Booked") {
      vColor = "red";
    } else if (pType === "Not Received") {
      vColor = "#E53888";
    } else if (pType === "Full Received") {
      vColor = "#89AC46";
    } else if (pType === "Partial Received") {
      vColor = "#89AC46";
    }

    return vColor;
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
      field: "BuyerName",
      filtering: false,
    },
    {
      title: "Brand",
      field: "BrandName",
      filtering: false,
    },
    {
      title: "Season",
      field: "SeasonName",
      filtering: false,
    },/*
    {
      title: "Season",
      field: "SeasonName",
      //filtering: false,
      filterComponent: () => (
        <input
          type="text"
          id="SeasonName"
          value={filters.Po}
          onChange={(e) => handleFilterChange("SeasonName", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
        color: "black",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "break-word",
      },
      headerStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
      },
    },
    {
      title: "Style",
      field: "StyleName",
      //filtering: false,
      filterComponent: () => (
        <input
          type="text"
          id="StyleName"
          value={filters.Po}
          onChange={(e) => handleFilterChange("StyleName", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
        color: "black",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "break-word",
      },
      headerStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
      },
    },*/
    {
      title: "Style",
      field: "StyleName",
      filtering: false,
    },
    {
      title: "GMTType",
      field: "GMTType",
      filtering: false,
    },
    {
      title: "Po",
      field: "Po",
      // hidden: type == "StyleWise" ? false : true,
      filterComponent: () => (
        <input
          type="text"
          id="Po"
          value={filters.Po}
          onChange={(e) => handleFilterChange("Po", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
        color: "black",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "break-word",
      },
      headerStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
      },
    },
    {
      title: "Color",
      field: "Color",
      filterComponent: () => (
        <input
          type="text"
          id="Color"
          value={filters.Color}
          onChange={(e) => handleFilterChange("Color", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
        color: "black",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "break-word",
      },
      headerStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
      },
    },/*
    {
      title: "ColorCode/Model",
      field: "Model",
      filterComponent: () => (
        <input
          type="text"
          id="Model"
          value={filters.Color}
          onChange={(e) => handleFilterChange("Model", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
        color: "black",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "break-word",
      },
      headerStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
      },
    },*/
    {
      title: "ItemNumber",
      field: "ItemNumber",
      filterComponent: () => (
        <input
          type="text"
          id="ItemNumber"
          value={filters.Color}
          onChange={(e) => handleFilterChange("ItemNumber", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
        color: "black",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "break-word",
      },
      headerStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
      },
    },
    {
      title: "Size",
      field: "Size",
      filterComponent: () => (
        <input
          type="text"
          id="Size"
          value={filters.Color}
          onChange={(e) => handleFilterChange("Size", e.target.value)}
          style={filterInputStyle}
        />
      ),
      cellStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
        color: "black",
        whiteSpace: "normal",
        wordBreak: "break-word",
        overflowWrap: "break-word",
      },
      headerStyle: {
        width: "150px",
        maxWidth: "150px",
        minWidth: "150px",
      },
    },
    {
      title: "Order Qty",
      field: "OrderQty",
      filtering: false,
    },
    {
      title: "Prod Company",
      field: "ProdCompany",
      filtering: false,
    },
    {
      title: "Plan date",
      field: "Plandate",
      filtering: false,
    },
     {
      title: "Plan Line",
      field: "PlanLine",
      filtering: false,
    },
    {
      title: "Plan Qty",
      field: "PlanQty",
      filtering: false,
    },
    {
      title: "Cutting Qty",
      field: "CuttingQty",
      filtering: false,
    },
     {
      title: "Cutting Balance",
      field: "CuttingBalance",
      filtering: false,
    },
     {
      title: "Cut %",
      field: "Cutperchant",
      filtering: false,
    },
     {
      title: "Prod. Start date",
      field: "ProdStartdate",
      filtering: false,
    },
    {
      title: "Sewing Qty",
      field: "ProductionQty",
      filtering: false,
    },/*
    {
      title: "Production Missing Qty",
      field: "PpcMissingQty",
      filtering: false,
    },
    {
      title: "Production Killed Qty",
      field: "PpcKilledQty",
      filtering: false,
    },*/
    {
      title: "Sewing WIP",
      field: "SewingWIP",
      filtering: false,
    },
    {
      title: "Inspection Date",
      field: "InspectionDate",
      filtering: false,
    },
    {
      title: "Inspection Status",
      field: "InspectionStatus",
      filtering: false,
    },
    {
      title: "Shipped Mode",
      field: "ShippedMode",
      filtering: false,
    },
    {
      title: "Port of Loading",
      field: "PortofLoading",
      filtering: false,
    },
    {
      title: "Port of Destination",
      field: "PortofDestination",
      filtering: false,
    },
    {
      title: "Ship Date",
      field: "ShipDate",
      filtering: false,
    },
    {
      title: "Ship Out Date",
      field: "ShipOutDate",
      filtering: false,
    },

    {
      title: "Shipment Qty",
      field: "ShipmentQty",
      filtering: false,
    },
    {
      title: "Balance Qty",
      field: "BalanceQty",
      filtering: false,
    },
    // {
    //   title: "Status",
    //   field: "Status",
    //   // width: "50px",
    //   render: (row) => (
    //     <div
    //       style={{
    //         backgroundColor: DefineColor(row.Status),
    //         color: "white",
    //         padding: "3px",
    //         borderRadius: "5px",
    //       }}
    //     >
    //       {row.Status}
    //     </div>
    //   ),
    //   filterComponent: () => (
    //     <input
    //       type="text"
    //       id="Status"
    //       value={filters.Status}
    //       onChange={(e) => handleFilterChange("Status", e.target.value)}
    //       style={filterInputStyle}
    //     />
    //   ),
    // },
  ];

  const loadData = async () => {
    var vFromdate = fromdate || "0";
    var companyid = selectedCompany.value || "0";
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var po = selectedPo.label || "0";
    var color = selectedColor.label || "0";

    if (buyerid && seasonid && styleid) {
      return await instance
        .post(
          `CommonBrand/get_cut_to_ship_details/${encodeURIComponent(
            vFromdate
          )}/${encodeURIComponent(companyid)}/${encodeURIComponent(
            buyerid
          )}/${encodeURIComponent(seasonid)}/${encodeURIComponent(
            styleid
          )}/${encodeURIComponent(po)}/${encodeURIComponent(color)}`
        )
        .then((res) => {
          var dt = res.data.res;
          if (dt) {
            var newData = JSON.parse(dt);

            setSetData(newData);
          } else {
            toast.error(`Data not found`);
          }
        });
    } else {
      toast.error("Please Select All Required Fields..!!!");
    }
  };

  const getDate = () => {
    // '2021-11-28'
    let d = new Date();
    d.setDate(d.getDate());

    let month = String(d.getMonth() + 1);
    let day = String(d.getDate());
    const year = String(d.getFullYear());

    if (month.length < 2) month = "0" + month;
    if (day.length < 2) day = "0" + day;

    const today = `${year}-${month}-${day}`;
    setFromDate(today);
  };

  const loadCompany = () => {
    instance.post(`Common/GetDropDownCompany`).then((res) => {
      setCompanyOption(res.data.res);
    });
  };

  const loadBuyerOptions = () => {
    instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const handleChangeBuyer = (value) => {
    var buyer = value;
    instance
      .post(`Common/buyerwiseseason/${encodeURIComponent(buyer)}`)
      .then((res) => setSeasonOption(res.data.res));

    setSelectedSeason({ label: "", value: 0 });
    setSelectedStyle([]);
    setStyleOption(null);
  };

  const handleChangeSeason = (season) => {
    debugger;
    var buyer = selectedBuyer.value;

    instance
      .post(
        `Challan/get_style_by_shipment/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}`
      )
      .then((res) => {
        console.log(res.data.res);
        setStyleOption(res.data.res);
      });
  };

  const loadPo = (styleName) => {
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var vPo = 0;

    instance
      .post(
        `Challan/get_po_by_shipment/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleName
        )}/${encodeURIComponent(vPo)}`
      )
      .then((res) => {
        setPoOption(res.data.res);
      });
  };

  const loadColor = (poNo) => {
    var buyerId = selectedBuyer.value;
    var seasonId = selectedSeason.value;
    var styleId = selectedStyle.value;
    var vColor = "0";

    instance
      .post(
        `Challan/get_color_by_shipment/${encodeURIComponent(
          buyerId
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(
          styleId
        )}/${encodeURIComponent(poNo)}/${encodeURIComponent(vColor)}`
      )
      .then((res) => {
        // color.unshift({ value: 0, label: "All Color" });
        setColorOption(res.data.res);
      });
  };

  const resetForm = () => {
    setFromDate("");
    setSelectedCompany({ label: "", value: 0 });
    setSelectedBuyer({ label: "", value: 0 });
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: 0 });
    setStyleOption([]);
    setSelectedStyle({ label: "", value: 0 });
    setColorOption([]);
    setSelectedColor({ label: "", value: 0 });
    setPoOption([]);
    setSelectedPo({ label: "", value: 0 });
    getDate();
    setSetData([]);
    setFilters([]);
  };

  const handleViews = () => {
    //var vFromdate = fromdate || "0";
   // var companyid = selectedCompany.value || "0";
    var buyerid = selectedBuyer.value;
    var seasonid = selectedSeason.value;
    var styleid = selectedStyle.value;
    var po = selectedPo.label || "0";
    var color = selectedColor.label || "0";

    if (buyerid && seasonid && styleid) {
      var Token = localStorage.getItem("token");
      var src = ReportBaseURL + "MGMT/CutToShipDetails/CutToShipDetails.aspx?";
      src =
        src +
        "tkcnfrce=" +
        Token +
        //"&fromdate=" +
        //vFromdate +
        //"&companyid=" +
        //companyid +
        "&buyerid=" +
        buyerid +
        "&seasonid=" +
        seasonid +
        "&styleid=" +
        styleid +
        "&po=" +
        po +
        "&color=" +
        color;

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
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
        >
          <div className="form-row pt-2">
            <div className="form-group col-md-2">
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
                          handleChangeBuyer(e.value);
                          setSelectedBuyer({ label: e.label, value: e.value });

                          setSelectedStyle({ label: "", value: 0 });
                          setStyleOption([]);
                          setSelectedStyle({ label: "", value: 0 });
                          setPoOption([]);
                          setSelectedPo({ label: "", value: "" });
                          setColorOption([]);
                          setSelectedColor({ label: "", value: 0 });
                          setSetData([]);
                          setFilters([]);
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
            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label required">
                    Season:
                  </label>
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
                            setPoOption([]);
                            setSelectedPo({ label: "", value: "" });
                            setColorOption([]);
                            setSelectedColor({ label: "", value: 0 });
                            setSetData([]);
                            setFilters([]);
                            handleChangeSeason(e.value);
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
                  <label className="col-md-4 control-label required">
                    Style:
                  </label>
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

                            setPoOption([]);
                            setSelectedPo({
                              label: "",
                              value: "",
                            });
                            setSelectedColor({
                              label: "",
                              value: "",
                            });
                            setColorOption([]);

                            loadPo(e.value);
                            setSetData([]);
                            setFilters([]);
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
            </div>
          

          
            <div className="form-group col-md-2">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Po No:</label>
                </div>
                <div className="col-md-8">
                  <Controller
                    render={() => (
                      <Select
                        styles={{
                          menu: (provided) => ({
                            ...provided,
                            zIndex: 9999,
                          }),
                        }}
                        options={poOption}
                        onChange={(e) => {
                          setSelectedPo({
                            label: e.label,
                            value: e.value,
                          });
                          setSelectedColor({
                            label: "",
                            value: "",
                          });
                          setSetData([]);
                          setFilters([]);
                          loadColor(e.label);
                        }}
                        //   onInputChange={(e, value) => {
                        //     loadReqOptions(selectedBuyer.value, e);
                        //   }}
                        value={{
                          value: selectedPo.value,
                          label: selectedPo.label,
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
            <div className="form-group col-md-2">
              <div className="form-horizontal">
                <div className="row form-group">
                  <label className="col-md-4 control-label">Color :</label>
                  <div className="col-md-8 ">
                    <Controller
                      control={control}
                      name="seasonid"
                      render={() => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={colorOption}
                          onChange={(e) => {
                            setSelectedColor({
                              label: e.label,
                              value: e.value,
                            });
                            setSetData([]);
                            setFilters([]);
                          }}
                          value={{
                            value: selectedColor.value,
                            label: selectedColor.label,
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
              <div className="pull-right">
                <button
                  className="btn btn-primary"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                  onClick={() => loadData()}
                >
                  <i class="fa fa-newspaper-o" aria-hidden="true"></i> view
                </button>
                
                <button
                  className="btn btn-danger"
                  onClick={resetForm}
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i> Reset
                </button>
              </div>
            </div>
          </div></div>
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
              padding: "2px",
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
            // rowStyle: {
            //   fontSize: "13px",
            //   border: "none",
            //   height: "10px",
            //   width: "10%",
            //   padding: "1px",
            //   textAlign: "center",
            // },
            filterCellStyle: {
              position: "sticky",
              top: 20,
              background: "#f5f5f5",
              zIndex: 999,
            },
            // fixedColumns: {
            //   left: 3,
            //   right: 0,
            // },
            // width: "900px",
            maxWidth: "900px",
            minWidth: "900px",
            maxBodyHeight: "600px",
            minBodyHeight: "300px",
            overflowY: "inherit",
            actionsColumnIndex: -1,
            addRowPosition: "first",
          }}
        />
      )}
    </>
  );
}
        
    



export default MerchantOrderStatus