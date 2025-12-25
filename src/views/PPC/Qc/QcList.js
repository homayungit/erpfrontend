import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import ToastLoad from "src/reusable/ToastLoad";
import DataTable from "react-data-table-component";
import Grid from "@material-ui/core/Grid";
import { toast } from "react-toastify";
import Select from "react-select";
import LoaderBar from "src/reusable/LoaderBar";
import { Button, Modal } from "react-bootstrap";
import ImageBaseURL from "src/axios/ImageUrl";

function QcList() {
  const [selectedColor, setSelectedColor] = useState({ label: "", value: "" });
  const [selectedSize, setSelectedSize] = useState([]);

  const [reqOption, setReqOption] = useState();
  const [selectedReq, setSelectedReq] = useState({ label: "", value: "" });
  const [season, setSeason] = useState(null);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [isModalShow, setIsModalShow] = useState(false);
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: "" });
  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });
  const [data, setData] = useState({});
  const [isShow, setIsShow] = useState(false);
  // const countPerPage = 15;

  const globalValue = useContext(GlobalValue);

  const [floorItemOption, setFloorItemOption] = useState();
  const [selectedFloorId, setSelectedFloorId] = useState({
    label: "",
    value: "",
  });
  const [brandOption, setBrandOption] = useState([]);
  const [selectedBrand, setSelectedBrand] = useState({
    label: "",
    value: "",
  });
  const [selectedOption, setSelectedOption] = useState('Yes');
  const [comment, setComment] = useState("");
  const [selectedRow, setSelectedRow] = useState([]);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  const [selectedDoc, setSelectedDoc] = useState("");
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

  useEffect(() => {
    getGridList(
      selectedBuyer.value ? selectedBuyer.value : 0,
      selectedSeason.value ? selectedSeason.value : 0,
      selectedStyle.value ? selectedStyle.value : 0,
      selectedReq.value ? selectedReq.value : 0,
      selectedFloorId.value ? selectedFloorId.value : 0
    );
    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
  }, []);


  const handlePatternView = (row) => {
    history.push({ pathname: "/PPC/quality-control-bulk-pattern/" + row.id + "/" + row.version });
  };

  const getGridList = async (byr, sgn, styl, reqno, floor) => {
    const param1 = byr;
    const param2 = sgn;
    const param3 = styl;
    const param4 = reqno;
    const param5 = floor;

    await instance
      .post(
        "stock_balance_declaration/get_all_cut_req_for_pattern_correction/?param1=" +
        param1 +
        "&param2=" +
        param2 +
        "&param3=" +
        param3 +
        "&param4=" +
        param4 +
        "&param5=" +
        param5
      )
      .then((res) => {
        setData(res.data.res);
        setIsShow(true);
        console.log(res.data.res);
      })
      .catch((err) => {
        setData({});
      });


  };

  const loadFloorId = () => {
    return instance
      .post("Common/get_floor_id")
      .then((res) => setFloorItemOption(res.data.res));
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

  const columns = [
    {
      name: "Action",
      width: "240px",
      center: true,
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            <button
              className="btn btn-info rounded"
              onClick={() => openModal(row)}
              type="button"
              data-toggle="tooltip"
              data-placement="top"
              title="Edit"
            >Correction
            </button>
            <button
              style={{
                borderRadius: "4px",
                color: "yellow",
                fontSize: "11px",
              }}
              className="btn btn-outline-info btn-sm"
              onClick={() => handlePatternView(row)}
              type="button"
            > Patterns
            </button>
          </li>
        </ul>
      ),
      grow: 2,
    },
    { name: "Vrsn", width: "60px", selector: (row) => <div style={{ fontWeight: "bold", color: "green" }}>{"V-" + row.version}</div> },
    // {
    //   name: "Pattern Make-Check",
    //   width: "100px",
    //   padding: "0px",
    //   selector: (row) =>
    //     <div style={{ backgroundColor: row.isFinal === 0 ? "#DE3163" : "#1abc9c", color: "white", padding: "5px", borderRadius: "5px" }}>
    //       {row.isFinal === 0 ? "Not Done" : "Done"}
    //     </div>
    // },
    {
      name: "Is Ok",
      width: "85px",
      padding: "0px",
      selector: (row) =>
        <div style={{ backgroundColor: row.isPatternOk === 0 ? "#DE3163" : "#1abc9c", color: "white", padding: "5px", borderRadius: "5px" }}>
          {row.isPatternOk === 0 ? "Not OK" : "0K"}
        </div>
    },
    {
      name: "CUT. NO",
      selector: "cutno",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Company",
      selector: "companyName",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Floor", selector: "floorName", hide: 2000 },
    { name: "Buyer", selector: "buyer", sortable: true, wrap: true, grow: 3 },
    {
      name: "Brand",
      selector: "brandname",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Season",
      selector: "seasonName",
      sortable: true,
      width: "80px",
      wrap: true,
      grow: 1,
    },
    {
      name: "Style",
      selector: "styleName",
      sortable: true,
      width: "80px",
      wrap: true,
      grow: 1,
    },
    {
      name: "Operation",
      selector: "operation",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    { name: "Po No", selector: "po", sortable: true, wrap: true, grow: 3 },
    { name: "Color", selector: "color", sortable: true, wrap: true, grow: 3 },
    { name: "Table No", selector: "tableno", width: "100px", hide: 2000 },
    {
      name: "Length",
      selector: "length",
      width: "70px",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Width",
      selector: "width",
      width: "90px",
      sortable: true,
      wrap: true,
      grow: 1,
    },
    {
      name: "Lay QTY",
      selector: "layqty",
      width: "80px",
      sortable: true,
      grow: 1,
    },
    {
      name: "Fabric Item",
      selector: "fabricItem",
      width: "100px",
      sortable: true,
      wrap: true,
      grow: 3,
    },
    {
      name: "Fabric Color",
      selector: "fabricColor",
      width: "100px",
      sortable: true,
      grow: 3,
    },
    {
      name: "Cutting No",
      selector: "cuttingNo",
      width: "100px",
      sortable: true,
      grow: 3,
    },
    {
      name: "Marker Status",
      selector: "markerStatusName",
      width: "100px",
      sortable: true,
      grow: 2,
    },
    {
      name: "Approved",
      selector: (row) =>
        row.isapproved === 1 ? (
          <button
            style={{ background: "#8071ce" }}
            className="btn btn-default btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Approved"
          >
            <i className="fa fa-check" aria-hidden="true"></i>
          </button>
        ) : (
          <button
            className="btn btn-warning btn-sm rounded-0"
            type="button"
            data-toggle="tooltip"
            data-placement="top"
            title="Not Approved Yet"
          >
            <i className="fa fa-times" aria-hidden="true"></i>
          </button>
        ),
    },
  ];


  const handleChangeUpload = (e) => {
    if (e.target.files.length > 0) {
      setSelectedDoc({
        data: e.target.files[0],
        url: URL.createObjectURL(e.target.files[0]),
      });
    } else {
      setSelectedDoc("");
    }
  };

  const resetForm = (e) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    setSelectedReq({ label: "", value: "" });
    setSelectedBuyer({ label: "", value: "" });
    setStyleOption(null);
    setSelectedStyle({ label: "", value: "" });
    setSeason(null);
    setSelectedSeason({ label: "", value: "" });

    loadBuyerOptions();
    loadRequisitionNo(0);
    loadFloorId();
    setSelectedFloorId({ label: "", value: "" });
    getGridList(0, 0, 0, 0, 0);
    setIsShow(false);
  };

  const loadBuyerOptions = () => {
    return instance
      .post("Common/GetDropDownBuyer")
      .then((res) => setBuyerOption(res.data.res));
  };

  const loadRequisitionNo = (value) => {
    return instance
      .post(`Common/get_requisition_no/${encodeURIComponent(value)}`)
      .then((res) => setReqOption(res.data.res));
  };

  const loadBrand = (buyerId) => {
    setBrandOption([]);
    setSelectedBrand({ label: "", value: "" });
    instance
      .post(`Laycutting/Get_cutting_Brand_By_Buyer/${encodeURIComponent(buyerId)}`)
      .then((res) => setBrandOption(res.data.res));
  };

  const handleChangeBrand = (brandId) => {
    setSelectedStyle({ label: "", value: "" });
    setStyleOption(null);
    var buyer = selectedBuyer.value;
    instance
      .post(`Laycutting/GetCuttingBuyerWiseSeason/${encodeURIComponent(buyer)}/${encodeURIComponent(brandId)}`)
      .then((res) => setSeason(res.data.res));
  };

  const loadStyleOptions = (val) => {
    return instance
      .post(
        `Laycutting/getCuttingStyleBuyerSeason/${encodeURIComponent(selectedBuyer.value)}/${encodeURIComponent(selectedBrand.value)}/${encodeURIComponent(val)}`
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const openModal = (row) => {
    setSelectedRow(row);
    setSelectedOption("Yes");
    setIsModalShow(true);
  }
  const closeModal = () => {
    setIsModalShow(false);
    setSelectedRow([]);
    setComment("");
  };


  const onSubmit = async () => {
    setIsSubmitDisable(true);

    const formData = new FormData();
    formData.append("id", selectedRow.id || "");
    formData.append("cutno", selectedRow.cutno || "");
    formData.append("companyid", selectedRow.companyid || "");
    formData.append("floorid", selectedRow.floorid || "");
    formData.append("buyerid", selectedRow.buyerid || "");
    formData.append("brandid", selectedRow.brandid || "");
    formData.append("seasonid", selectedRow.seasonid || "");
    formData.append("styleid", selectedRow.styleid || "");
    formData.append("po", selectedRow.po || "");
    formData.append("color", selectedRow.color || "");
    formData.append("layqty", selectedRow.layqty || "");
    formData.append("year", selectedRow.year || "");
    formData.append("length", selectedRow.length || "");
    formData.append("width", selectedRow.width || "");
    formData.append("tableno", selectedRow.tableno || "");
    formData.append("fabricItem", selectedRow.fabricItem || "");
    formData.append("fabricColor", selectedRow.fabricColor || "");
    formData.append("markerStatusName", selectedRow.markerStatusName || "");
    formData.append("patternNumber", selectedRow.patternNumber || "");
    formData.append("cuttingNo", selectedRow.cuttingNo || "");
    formData.append("operation", selectedRow.operation || "");
    formData.append("version", selectedRow.version || "");
    formData.append("docFile", selectedDoc.data || "");
    formData.append("doctUrl", selectedDoc.url || "");
    formData.append("isPatternOk", selectedOption === "Yes" ? 1 : 0);
    formData.append("comment", comment || "0");
    formData.append("userid", globalValue.userid);
    formData.append("adloginid", globalValue.adloginid);

    if ((comment && selectedOption === "No") || (!comment && selectedOption === "Yes")) {
      await instance.post(`stock_balance_declaration/BulkPatternCorrectionRequest`, formData)
        .then((res) => {
          var result = res.data.res;
          if (result) {
            if (result === "Successfully Submitted !") {
              closeModal();
              getGridList(
                selectedBuyer.value ? selectedBuyer.value : 0,
                selectedSeason.value ? selectedSeason.value : 0,
                selectedStyle.value ? selectedStyle.value : 0,
                selectedReq.value ? selectedReq.value : 0,
                selectedFloorId.value ? selectedFloorId.value : 0
              );
              toast.success(result);
            }
            else toast.error(result);
          } else {
            toast.error("Failed to Save !");
          }
        })
        .catch((err) => {
          toast.error("Failed to Save !");
        });
    }
    else {
      toast.error("Enter Required Fields !");
    }
    setIsSubmitDisable(false);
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
                    <label className="control-label">CUT. NO:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({ ...provided, zIndex: 9999 }),
                          }}
                          options={reqOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedReq({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          onInputChange={(e, value) => {
                            debugger;
                            if (e !== "") {
                              loadRequisitionNo(e);
                            }
                          }}
                          value={{
                            value: selectedReq.value,
                            label: selectedReq.label,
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
                    <label className="control-label">Floor:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={floorItemOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedFloorId({
                              label: e.label,
                              value: e.value,
                            });
                          }}
                          value={{
                            value: selectedFloorId.value,
                            label: selectedFloorId.label,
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
                            setSelectedBuyer({
                              label: e.label,
                              value: e.value,
                            });
                            loadBrand(e.value);
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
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
                    <label className="control-label">Brand:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          options={brandOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedBrand({
                              label: e.label,
                              value: e.value,
                            });
                            handleChangeBrand(e.value);
                            setSeason([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                          }}
                          value={{
                            value: selectedBrand.value,
                            label: selectedBrand.label,
                          }}
                        />
                      )}
                      name="buyer"
                      control={control}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group col-md-3">
                <div className="form-horizontal">
                  <div className="row form-group">
                    <label className="col-md-4  control-label">Season :</label>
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
                              loadStyleOptions(e.value);
                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });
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
                <div className="row">
                  <div className="col-lg-4 text-right">
                    <label className="control-label">Style:</label>
                  </div>
                  <div className="col-lg-7">
                    <Controller
                      control={control}
                      name="styleId"
                      render={({ onChange, value, label, name, ref }) => (
                        <Select
                          cacheOptions
                          defaultOptions
                          styles={{
                            menu: (provided) => ({
                              ...provided,
                              zIndex: 9999,
                            }),
                          }}
                          getOptionLabel={(e) => e.label}
                          getOptionValue={(e) => e.value}
                          options={styleOption ? styleOption : []}
                          onChange={(val) =>
                            onChange(
                              (val.value, val.label),
                              setSelectedStyle({
                                label: val.label,
                                value: val.value,
                              })
                            )
                          }
                          value={{
                            label: selectedStyle.label,
                            value: selectedStyle.value,
                          }}
                        />
                      )}
                      rules={{ required: "Please Select" }}
                    />
                  </div>
                </div>
              </div>
              <div className="form-group col-md-6 ">
                <div className="pull-right" style={{ marginRight: "1.5em" }}>
                  <button
                    style={{ borderRadius: "4px" }}
                    type="button"
                    className="btn btn-info ml-3"
                    onClick={() => {
                      getGridList(
                        selectedBuyer.value ? selectedBuyer.value : 0,
                        selectedSeason.value ? selectedSeason.value : 0,
                        selectedStyle.value ? selectedStyle.value : 0,
                        selectedReq.value ? selectedReq.value : 0,
                        selectedFloorId.value ? selectedFloorId.value : 0
                      );
                    }}
                    data-toggle="tooltip"
                    data-placement="Find"
                    title="Find"
                  >
                    <i className="fa fa-search"> </i>
                  </button>
                  <button
                    style={{ borderRadius: "4px" }}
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
      </div>

      <div>
        <ToastLoad />
        {isShow ? (
          <div className="tab-content">
            <div
              className="tab-pane fade show active"
              id="home"
              style={{ marginTop: "25px" }}
            >
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <DataTable
                    title="Pending Marker List"
                    columns={columns}
                    data={data.items.sort((a, b) => (a["id"] > b["id"] ? -1 : 1))}
                    highlightOnHover
                    customStyles={customStyles}
                    noHeader={true}
                  />
                  <br />
                </Grid>
              </Grid>
            </div>
          </div>
        ) : (
          <LoaderBar />
        )}
      </div>


      {/* ------------Delivery Modal------------------------------------ */}
      <Modal
        size="l"
        // dialogClassName="my-modal"
        show={isModalShow}
        onHide={() => closeModal()}
        backdrop="static"
        keyboard={false}
        // size="lg"
        centered
      >
        <Modal.Header closeButton>
          <Modal.Title>
            &nbsp;&nbsp;&nbsp;&nbsp; <b>{`Cut No. : ${selectedRow.cutno}`}</b>
          </Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "#b6e2b6" }}>
          <div className="col-lg-12 p-0">
            <div>
              <label className="custom-radio ml-3">
                <input
                  type="radio"
                  value="Option 1"
                  style={{ width: '17px', height: '17px' }}
                  checked={selectedOption === "Yes"}
                  onChange={() => setSelectedOption("Yes")}
                />
                <span className="radio-label ml-2" style={{ fontSize: '20px' }}>No Need Correction</span>
              </label>
              <label className="custom-radio ml-3">
                <input
                  type="radio"
                  value="Option 2"
                  style={{ width: '17px', height: '17px' }}
                  checked={selectedOption === "No"}
                  onChange={() => {
                    setSelectedOption("No");
                    setComment("");
                  }}
                />
                <span className="radio-label ml-2" style={{ fontSize: '20px' }}>Need Correction</span>
              </label>
            </div>
            {
              selectedOption == "No" &&
              <div>
                <div className="form-group col-md-12 mt-3">
                  <div className="row">
                    <div className="col-lg-2 text-right">
                      <label className="control-label required">
                        Comment :
                      </label>
                    </div>
                    <div className="col-lg-10">

                      <textarea
                        rows="4"
                        style={{
                          width: "100%",
                          borderRadius: "4px",
                          color: "black",
                        }}
                        value={comment}
                        onChange={(e) => {
                          setComment(e.target.value);
                        }}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-12">
                  <div className="row">
                    <div className="col-lg-2 text-right">
                      <label className="control-label">
                        Doc :
                      </label>
                    </div>
                    <div className="col-lg-5">
                      <input
                        type="file"
                        id="flash-meeting-doc"
                        accept="image/*"
                        onChange={handleChangeUpload}
                      />
                    </div>
                    <div className="form-group col-md-5 row">
                      {selectedDoc.url && !selectedDoc.data &&
                        <div>
                          <a
                            href={
                              selectedDoc.url
                                ? ImageBaseURL + "SampleImages/" + selectedDoc.url
                                : selectedDoc.url
                            }
                            download="Example-PDF-document"
                            target="_blank"
                            rel="noreferrer"
                          >
                            <img
                              src={
                                selectedDoc.url
                                  ? ImageBaseURL +
                                  "SampleImages/" +
                                  selectedDoc?.url
                                  : selectedDoc?.url
                              }
                              alt={
                                selectedDoc.url
                                  ? selectedDoc?.url
                                  : selectedDoc?.data?.name
                              }
                              width="50"
                              height="50"
                              style={{ border: "2px solid black" }}
                            />
                          </a>
                        </div>}
                    </div>

                  </div>
                </div>
              </div>
            }

          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button
            Button
            variant="danger"
            onClick={() => closeModal()}
            style={{ borderRadius: "4px" }}
          >
            Close
          </Button>
          <Button
            disabled={isSubmitDisable}
            Button
            variant="success"
            onClick={() => onSubmit()}
            style={{ borderRadius: "4px" }}
          >
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
      {/* ------------End Delivery Modal------------------------------------ */}

    </>
  );
}
export default QcList;
