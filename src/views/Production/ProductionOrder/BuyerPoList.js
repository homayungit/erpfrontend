import React, { Fragment, useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import instance from "src/axios/axiosHeader";
import GlobalValue from "src/GlobalValue";
import { Controller } from "react-hook-form";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import DataTable from "react-data-table-component";
import MaterialTable from "material-table";
import { CSVLink } from "react-csv";
import LoaderBar from "src/reusable/LoaderBar";
import { toast } from "react-toastify";
import $ from "jquery";
import { white } from "@cimpress/react-components/lib/colors";
import Export from "react-data-table-component";
import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

// ----------------------

function BuyerPoList() {
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [selectedSeasonID, setSelectedSeasonID] = useState();

  const [buyerOption, setBuyerOption] = useState();
  const [seasonOption, setSeasonOption] = useState();
  const [buyDateOption, setBuyDateOption] = useState();
  const [poOption, setPOOption] = useState();
  const [styleOption, setStyleOption] = useState();
  const [itemOption, setItemOption] = useState();

  const [detailData, setDetailData] = useState([]);
  const [headerData, setHeaderData] = useState([]);
  const [isShow, setIsShow] = useState(false);
  // const [beneficaryData, setBeneficaryData] = useState([]);

  const [selectedPOID, setSelectedPOID] = useState();
  const [selectedStyleID, setSelectedStyleID] = useState();
  const [selectedItemID, setSelectedItemID] = useState();

  const [showLoader, setShowLoader] = useState(false);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: "",
  });
  const [selectedPO, setSelectedPO] = useState({ label: "", value: "" });
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [selectedItem, setSelectedItem] = useState({ label: "", value: "" });

  const [poDetails, setPoDetails] = useState([]);
  const [page, setPage] = useState(1);
  const countPerPage = 100;
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
  };

  // ----------------------

  useEffect(() => {
    loadBuyerOptions();
  }, []);
  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  function handleChangeBuyer(v) {
    if (v != null) {
      setIsShow(false);
      setHeaderData([]);
      setPoDetails([]);
      loadSeasonOptionsByID(v);
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };
      instance
        .post("ProductionOrder/POHeader/?param1=" + v, data)
        .then((res) => {
          var data = JSON.parse(res.data.res[0].menujson);
          setHeaderData(data);
        })
        .catch((err) => {
          setHeaderData([]);
        });
    }
  }
  function SearchPO(e) {
    if (selectedBuyer.value) {
      setPoDetails([]);
      var param1 = selectedBuyer.value;
      var param2 = selectedSeason.value !== "" ? selectedSeason.value : "";
      var param3 = selectedPO.label !== "" ? selectedPO.label : "";
      var param4 = selectedStyle.label !== "" ? selectedStyle.label : "";
      var param5 = selectedItem.label !== "" ? selectedItem.label : "";
      var param6 = $("#search").val();
      var param7 = selectedBuyDate.label !== "" ? selectedBuyDate.label : "";

      e.preventDefault();
      var data = {
        skip: (page - 1) * countPerPage + 1,
        take: page * countPerPage,
      };

      instance
        .post(
          "ProductionOrder/GetAll/?param1=" +
            param1 +
            "&param2=" +
            param2 +
            "&param3=" +
            param3 +
            "&param4=" +
            param4 +
            "&param5=" +
            param5 +
            "&param6=" +
            param6 +
            "&param7=" +
            param7,
          data
        )
        .then((res) => {
          debugger;
          setPoDetails(res.data.res);
          console.log(res.data.res);
          setShowLoader(true);
        })
        .catch((err) => {
          setPoDetails([]);
          setShowLoader(false);
        });
    } else {
      toast.error("Please select Buyer");
      setShowLoader(false);
    }
  }

  function handleChangeSeason(v) {
    if (v != null) {
      setPoDetails([]);
      setSelectedSeasonID(v);
      loadStyleOptionsByID(v);
      // loadPOOptionsByID(v);
    }
  }
  function handleChangePO(v) {
    if (v != null) {
      setPoDetails([]);
      setSelectedPOID(v);
      // loadStyleOptionsByID(v);
      loadItemOptionsByID(v);
    }
  }

  function handleChangeStyle(v) {
    debugger;
    if (v != null) {
      setPoDetails([]);
      //setSelectedStyleID(v);
      // loadItemOptionsByID(v);
      loadPOOptionsByID(v);
    }
  }

  function handleChangeItem(v) {
    if (v != null) {
      setPoDetails([]);
      setSelectedItemID(v);
    }
  }
  const loadItemOptionsByID = async (poid) => {
    return instance
      .post(
        `Common/GetDropDownItemByBuyerAndSeasonPOAndStyleID/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeasonID)}/${encodeURIComponent(
          selectedStyle.value
        )}/${encodeURIComponent(poid)}`
      )
      .then((res) => setItemOption(res.data.res));
  };
  const loadSeasonOptionsByID = async (buyerid) => {
    return instance
      .post(`Common/GetDropDownSeasonByBuyerID/${encodeURIComponent(buyerid)}`)
      .then((res) => {
        setSeasonOption(res.data.res);
      });
  };
  const loadPOOptionsByID = async (styleid) => {
    return instance
      .post(
        `Common/GetDropDownPOByBuyerAndSeasonID/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(selectedSeason.value)}/${encodeURIComponent(
          styleid
        )}`
      )
      .then((res) => setPOOption(res.data.res));
  };

  const loadStyleOptionsByID = async (poid) => {
    return instance
      .post(
        // `Common/GetDropDownStyleByBuyerAndSeasonAndPOID/${selectedBuyer.value}/${selectedSeasonID}/${poid}`
        `Common/GetDropDownStyleByBuyerAndSeasonAndPOID/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(poid)}/${encodeURIComponent(0)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const loadBuyDate = async (seasonId) => {
    return instance
      .post(
        `Common/GetDropDownBuyDateByBuyerAndSeasonAndPOID/${encodeURIComponent(
          selectedBuyer.value
        )}/${encodeURIComponent(seasonId)}/${encodeURIComponent(0)}`
      )
      .then((res) => setBuyDateOption(res.data.res));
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
        whiteSpace: "pre",
        // paddingLeft: '0 8px'
      },
    },
    cells: {
      style: {
        fontSize: "13px",
        whiteSpace: "pre",
        //paddingLeft: '0 8px',
      },
    },
  };

  const { control } = useForm({});

  const resetForm = () => {
    //debugger;
    setSelectedBuyer({ label: "", value: "" });
    setSelectedSeason({ label: "", value: "" });
    setSelectedBuyDate({ label: "", value: "" });
    setSelectedPO({ label: "", value: "" });
    setSelectedStyle({ label: "", value: "" });
    setSelectedItem({ label: "", value: "" });
    setHeaderData([]);
    setPoDetails([]);
  };

  const generateExcel = () => {
    var data = poDetails.items.map((o) =>
      Object.fromEntries(
        Object.entries(o)
          .filter(([k]) => headerData.some((x) => x.selector === k))
          .map(([k, v]) => [k, v ?? ""])
      )
    );
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    const buffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const file = new Blob([buffer], { type: "application/octet-stream" });
    saveAs(file, "PO_Order_List.xlsx");
  };

  return (
    <Fragment>
      <ToastLoad />

      <div className="row">
        <div className="form-group col-lg-2">
          <div className="row">
            <div className="col-lg-4">
              <label className="required">Buyer:</label>
            </div>
            <div className="col-lg-8">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    options={buyerOption}
                    onChange={(e) => {
                      onChange(e.label);
                      setDetailData([]);
                      setPoDetails([]);
                      setSeasonOption([]);
                      setPOOption([]);
                      setStyleOption([]);
                      setItemOption([]);
                      setSelectedBuyer({
                        label: e.label,
                        value: e.value,
                      });
                      setSelectedSeason({ label: "", value: "" });
                      setSelectedBuyDate({ label: "", value: "" });
                      setSelectedStyle({ label: "", value: "" });
                      setSelectedPO({ label: "", value: "" });
                      setSelectedItem({ label: "", value: "" });
                      handleChangeBuyer(e.value);
                    }}
                    value={{
                      value: selectedBuyer.value,
                      label: selectedBuyer.label,
                    }}
                  />
                )}
                name="buyer"
                control={control}
                defaultValue={null}
              />
            </div>
          </div>
        </div>
        <div className="form-group col-lg-2">
          <div className="row ">
            <div className="col-lg-4">
              <label>Season:</label>
            </div>
            <div className="col-lg-8 ">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    options={seasonOption}
                    onChange={(e) => {
                      onChange(e.label);
                      setDetailData([]);
                      setPoDetails([]);
                      setPOOption([]);
                      setStyleOption([]);
                      setItemOption([]);
                      setSelectedSeason({
                        label: e.label,
                        value: e.value,
                      });
                      setSelectedBuyDate({ label: "", value: "" });
                      setSelectedStyle({ label: "", value: "" });
                      setSelectedPO({ label: "", value: "" });
                      setSelectedItem({ label: "", value: "" });
                      handleChangeSeason(e.value);
                      loadBuyDate(e.value);
                    }}
                    value={{
                      value: selectedSeason.value,
                      label: selectedSeason.label,
                    }}
                  />
                )}
                name="season"
                control={control}
                defaultValue={null}
              />
            </div>
          </div>
        </div>

        <div className="form-group col-lg-2">
          <div className="row ">
            <div className="col-lg-4">
              <label>Buy Date:</label>
            </div>
            <div className="col-lg-8 ">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    options={buyDateOption}
                    onChange={(e) => {
                      onChange(e.label);
                      setDetailData([]);
                      setPoDetails([]);
                      setPOOption([]);
                      setItemOption([]);
                      setSelectedBuyDate({
                        label: e.label,
                        value: e.value,
                      });
                      setSelectedStyle({ label: "", value: "" });
                      setSelectedPO({ label: "", value: "" });
                      setSelectedItem({ label: "", value: "" });
                    }}
                    value={{
                      value: selectedBuyDate.value,
                      label: selectedBuyDate.label,
                    }}
                  />
                )}
                name="buyDate"
                control={control}
                defaultValue={null}
              />
            </div>
          </div>
        </div>

        <div className="form-group col-lg-2">
          <div className="row">
            <div className="col-lg-4">
              <label>Style:</label>
            </div>
            <div className="col-lg-8 ">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    options={styleOption}
                    onChange={(e) => {
                      onChange(e.label);
                      setDetailData([]);
                      setPoDetails([]);
                      setItemOption([]);
                      setPOOption([]);
                      setSelectedStyle({
                        label: e.label,
                        value: e.value,
                      });
                      setSelectedPO({ label: "", value: "" });
                      setSelectedItem({ label: "", value: "" });
                      handleChangeStyle(e.value);
                    }}
                    value={{
                      value: selectedStyle.value,
                      label: selectedStyle.label,
                    }}
                  />
                )}
                name="style"
                control={control}
                defaultValue={null}
              />
            </div>
          </div>
        </div>

        <div className="form-group col-lg-2">
          <div className="row ">
            <div className="col-lg-4">
              <label>PO NO:</label>
            </div>
            <div className="col-lg-8 ">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    options={poOption}
                    onChange={(e) => {
                      onChange(e.label);
                      setDetailData([]);
                      setPoDetails([]);
                      setItemOption([]);
                      setSelectedPO({
                        label: e.label,
                        value: e.value,
                      });
                      setSelectedItem({ label: "", value: "" });
                      handleChangePO(e.value);
                    }}
                    value={{
                      value: selectedPO.value,
                      label: selectedPO.label,
                    }}
                  />
                )}
                name="po_id"
                control={control}
                defaultValue={null}
              />
            </div>
          </div>
        </div>

        <div className="form-group col-lg-2">
          <div className="row ">
            <div className="col-lg-4">
              <label>GMT.Type:</label>
            </div>
            <div className="col-lg-8 ">
              <Controller
                render={({ onChange, value }) => (
                  <Select
                    options={itemOption}
                    onChange={(e) => {
                      onChange(e.label);
                      setDetailData([]);
                      setPoDetails([]);
                      setSelectedItem({
                        label: e.label,
                        value: e.value,
                      });

                      handleChangeItem(e.value);
                    }}
                    value={{
                      value: selectedItem.value,
                      label: selectedItem.label,
                    }}
                  />
                )}
                name="item"
                control={control}
                defaultValue={null}
              />
            </div>
          </div>
        </div>
        <div className="form-group col-lg-12 justify-content-end">
          <div className="pull-right">
            <button
              type="button"
              className="btn btn-sm btn-primary"
              name="Search"
              title="Search"
              onClick={SearchPO}
            >
              <i className="fa fa-search fa-sm"> </i>
            </button>
            <button
              type="button"
              className="btn btn-sm btn-danger"
              name="Reset"
              title="Reset"
              onClick={resetForm}
            >
              <i className="fa fa-repeat"> </i>
            </button>
            {poDetails.items && (
              <button
                type="button"
                name="Download XL"
                title="Download XL"
                className="btn btn-sm btn-success"
                onClick={() => {
                  generateExcel();
                }}
              >
                <i
                  className="fa fa-download"
                  style={{ color: "white", fontWeight: "bold" }}
                >
                  {" "}
                </i>
              </button>
            )}
          </div>
        </div>
      </div>

      {poDetails.items ? (
        <>
          <DataTable
            title="PO/Order List"
            columns={headerData}
            data={poDetails.items.slice(
              countPerPage * (page - 1),
              countPerPage * (page - 1) + countPerPage
            )}
            highlightOnHover
            pagination
            paginationServer
            paginationTotalRows={poDetails.totalCount}
            paginationPerPage={countPerPage}
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
            className="-striped -highlight"
            onChangePage={(page) => setPage(page)}
            customStyles={customStyles}
            noHeader={true}
            localization={{
              toolbar: {
                exportCSVName: "Export Excel",
                exportPDFName: "Export PDF",
              },
            }}
            // actions={[
            //   <button
            //     key="export-excel"
            //     className="btn btn-primary"
            //     onClick={() => exportToExcel(columns, data)}
            //   >
            //     Export to Excel
            //   </button>
            // ]}
            options={{
              exportButton: true,
              exportAllData: true,
              paging: true,
              selection: true,
              filtering: true,
            }}
            fixedHeader
            fixedHeaderScrollHeight="500px"
          />
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <h3>
              <strong>
                Total Order Qty: {poDetails ? poDetails.totalData : 0}{" "}
              </strong>{" "}
            </h3>
          </div>
        </>
      ) : (
        <div>{showLoader && <LoaderBar />}</div>
      )}
    </Fragment>
  );
}

export default React.memo(BuyerPoList);
