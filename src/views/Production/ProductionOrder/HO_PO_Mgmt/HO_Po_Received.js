import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import DataTable from "react-data-table-component";
import makeAnimated from "react-select/animated";
import { confirmAlert } from "react-confirm-alert";
import Select from "react-select";
import moment from "moment-timezone";
import $ from "jquery";
// require("./Customstyles.css");

function HO_Po_Received() {
  const [page, setPage] = useState(1);
  const countPerPage = 1000;

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const globalValue = useContext(GlobalValue);

  const history = useHistory();
  const backToList = () => {
    history.goBack();
    reset();
  };

  const [clearSelection, setClearSelection] = useState(false);
  const [totalOrderQty, setTotalOrderQty] = useState();
  const [isdeletePermit, setIsdeletePermit] = useState(null);

  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: 0 });

  const [yearOption, setYearOption] = useState([]);
  const [selectedYear, setSelectedYear] = useState({ label: "", value: 0 });

  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({ label: "", value: 0 });

  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({ label: "", value: 0 });

  const [poOption, setPoOption] = useState([]);
  const [selectedPo, setSelectedPo] = useState({ label: "", value: 0 });

  const [colorOption, setColorOption] = useState([]);
  const [selectedColor, setSelectedColor] = useState({ label: "", value: 0 });

  const [sizeOption, setSizeOption] = useState([]);
  const [selectedSize, setSelectedSize] = useState({ label: "", value: 0 });

  const [buydateOption, setBuydateOption] = useState([]);
  const [selectedBuydate, setSelectedBuydate] = useState({
    label: "",
    value: 0,
  });

  const [selectedData, setSelectedData] = React.useState();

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

  const handleChangeBuyer = (val) => {
    JSON.stringify({
      byr: val,
    });

    instance
      .post(
        `head_office/get_year_by_buyer`,
        JSON.stringify({
          buyer: val,
        })
      )
      .then((res) => setYearOption(res.data.res));
  };
  const handleChangeYear = (byr, val) => {
    instance
      .post(
        `head_office/get_season_by_buyer_year`,
        JSON.stringify({
          buyer: byr,
          year: val,
        })
      )
      .then((res) => setSeasonOption(res.data.res));
  };

  const handleChangeSeason = (byr, year, sgn) => {
    instance
      .post(
        `head_office/get_style_by_buyer_year_season`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
        })
      )
      .then((res) => setStyleOption(res.data.res));
  };

  const handleChangeStyle = (byr, year, sgn, styl) => {
    var po = "0";
    var clr = "0";
    var size = "0";
    // po
    instance
      .post(
        `head_office/get_po_by_buyer_year_season_style`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
          style: styl,
        })
      )
      .then((res) => setPoOption(res.data.res));
    // color
    instance
      .post(
        `head_office/get_color_by_buyer_year_season_style`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
          style: styl,
          po: po,
        })
      )
      .then((res) => setColorOption(res.data.res));
    // Size
    instance
      .post(
        `head_office/get_size_by_buyer_year_season_style`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
          style: styl,
          po: po,
          color: clr,
        })
      )
      .then((res) => setSizeOption(res.data.res));
    // buydate
    instance
      .post(
        `head_office/get_buydate_by_buyer_year_season_style`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
          style: styl,
          po: po,
          color: clr,
          size: size,
        })
      )
      .then((res) => setBuydateOption(res.data.res));
  };

  const handleChangePo = (byr, year, sgn, styl, po) => {
    var clr = "0";
    var size = "0";
    // color
    instance
      .post(
        `head_office/get_color_by_buyer_year_season_style`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
          style: styl,
          po: po,
        })
      )
      .then((res) => setColorOption(res.data.res));
    // Size
    instance
      .post(
        `head_office/get_size_by_buyer_year_season_style`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
          style: styl,
          po: po,
          color: clr,
        })
      )
      .then((res) => setSizeOption(res.data.res));
    // buydate
    instance
      .post(
        `head_office/get_buydate_by_buyer_year_season_style`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
          style: styl,
          po: po,
          color: clr,
          size: size,
        })
      )
      .then((res) => setBuydateOption(res.data.res));
  };

  const handleChangeColor = (byr, year, sgn, styl, po, clr) => {
    var size = "0";
    // Size
    instance
      .post(
        `head_office/get_size_by_buyer_year_season_style`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
          style: styl,
          po: po,
          color: clr,
        })
      )
      .then((res) => setSizeOption(res.data.res));
    // buydate
    instance
      .post(
        `head_office/get_buydate_by_buyer_year_season_style`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
          style: styl,
          po: po,
          color: clr,
          size: size,
        })
      )
      .then((res) => setBuydateOption(res.data.res));
  };

  const handleChangeSize = (byr, year, sgn, styl, po, clr, size) => {
    // buydate
    instance
      .post(
        `head_office/get_buydate_by_buyer_year_season_style`,
        JSON.stringify({
          buyer: byr,
          year: year,
          season: sgn,
          style: styl,
          po: po,
          color: clr,
          size: size,
        })
      )
      .then((res) => setBuydateOption(res.data.res));
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
    }
  );

  const resetForm = (e) => {
    // e.preventDefault();
    setData([]);
    setSelectedData([]);
    setBuyerOption([]);
    setSelectedBuyer({ label: "", value: "" });
    setYearOption([]);
    setSelectedYear({ label: "", value: "" });

    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });

    setStyleOption([]);
    setSelectedStyle({ label: "", value: "" });

    setPoOption([]);
    setSelectedPo({ label: "", value: "" });

    setColorOption([]);
    setSelectedColor({ label: "", value: "" });

    setSizeOption([]);
    setSelectedSize({ label: "", value: "" });

    setBuydateOption([]);
    setSelectedBuydate({ label: "", value: "" });

    setCompanyOption([]);
    setSelectedCompany({ label: "", value: "" });

    setTotalOrderQty();

    loadBuyerOptions();
    loadCompany();
  };

  const handleChange = (state) => {
    debugger;
    var totalQty = 0;
    setSelectedData(state.selectedRows);

    state.selectedRows.map((elem) => {
      totalQty += parseInt(elem.orderQty);
    });
    setTotalOrderQty(totalQty);
    // console.log(selectedData);
  };

  // state = { toggledClearRows: false }
  // const handleClearRows = () => {
  //   this.setState({ toggledClearRows: !this.state.toggledClearRows });
  // };

  const handleDelete = (row) => {
    var finaldata = {};
    debugger;
    var finaldata = {
      id: row.id,
      isCheck: 0,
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
                    "Grn/DeletePP_Meeting_Master",
                    JSON.stringify(finaldata)
                  )
                  .then((res) => {
                    if (res) {
                      toast.success("SuccessFully Deleted");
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

  useEffect(() => {
    loadBuyerOptions();
    loadCompany();
    GetUserDeletepermission();
  }, [page]);

  const GetUserDeletepermission = async () => {
    setIsdeletePermit(null);

    var url = window.location.href.split("#")[1];

    var data = {
      id: globalValue.userid,
      menujson: url,
    };
    await instance
      .post("Common/get_user_delete_permission", JSON.stringify(data))
      .then((res) => {
        if (res.data.res === "false") {
          setIsdeletePermit(false);
        } else {
          setIsdeletePermit(true);
        }
      })
      .catch((err) => {
        setIsdeletePermit(null);
        console.log(err);
      });
  };

  const handleEdit = (row) => {
    // const win = window.open(
    //   "/store/pp-meeting-status/meeting-status-edit/" + row.id
    //   //"_blank"
    // );
    // win.focus();

    history.push("/store/pp-meeting-status/meeting-status-edit/" + row.id);
  };

  const [data, setData] = useState([]);
  const [checkLengthForData, setCheckLengthForData] = useState(0);

  const loadPoList = async (
    byr,
    year,
    sgn,
    styl,
    po,
    color,
    size,
    buydate,
    companyId
  ) => {
    setTotalOrderQty(0);
    setData([]);
    setClearSelection(!clearSelection);
    setSelectedData(null);
    debugger;
    if (byr && year && sgn && styl && companyId) {
      instance
        .post(
          `head_office/HO_Po_Received_Grid`,
          JSON.stringify({
            buyer: byr,
            year: year,
            season: sgn,
            style: styl,
            po: po,
            color: color,
            size: size,
            buydate: buydate,
            companyId: companyId.toString(),
          })
        )
        .then((res) => {
          var result = JSON.parse(res.data.res[0].menujson);
          if (result) {
            setData(result);
            let a = document.getElementsByClassName("rdt_TableHead");
            a[0].style.position = "sticky";
            // console.log("respondes" + result);
            setCheckLengthForData(result ? result.length : 0);
          } else {
            toast.error("Already received all. No more data found!");
            // resetForm();
          }
        })
        .catch((err) => {
          if (err) {
            toast.error("No Data Found!");
          }
          console.log(err);
          setData({});
        });
    } else {
      toast.error("Please select all the required fields...");
    }
  };

  var errorArray = [];

  const handleProcess = () => {
    // e.preventDefault();
    setData([]);
    var counter = 0;

    selectedData.forEach((element) => {
      // debugger;
      (async (element) => {
        if (element != null) {
          var masterData = {};
          masterData.orderId = element.orderId;
          masterData.assignFactoryId = selectedCompany.value;
          masterData.assignTo = element.benificieryName;
          const master = { ...masterData, ...globalValue };

          // console.log(fdata);
          await instance
            .post(
              "head_office/HO_Data_Connection_Insert",
              JSON.stringify(master)
            )
            .then((res) => {
              debugger;
              res.data.res.forEach((element) => {
                errorArray.push(element);
                //console.log(element)
              });
              counter = counter + 1;
            })
            .catch((error) => console.log(error));
        }
        if (selectedData.length === counter) {
          var blob = new Blob(
            errorArray.map((v) => {
              return [v.errorlist] + "\n";
            }),
            { type: "text/plain" }
          );
          var url = window.URL.createObjectURL(blob);
          var a = document.createElement("a");
          a.href = url;
          a.download =
            "CheckList-" +
            moment(Date.now()).format("DD-MM-yyyy h:mm:ss") +
            ".txt";
          a.click();
          toast.success("Process going on...!!!");
          resetForm();
        }
      })(element);
    });
    setSelectedData([]);
  };

  const customStyles = {
    title: {
      style: {
        fontSize: "15px",
      },
    },
    rows: {
      style: {
        minHeight: "30px",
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
    // { name: "SL", cell: (row, index) => index + 1 },

    // {
    //   name: "Id",
    //   selector: "id",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Order Id",
    //   selector: "orderId",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Buyer Id",
    //   selector: "buyerId",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Buyer Code",
    //   selector: "buyerCode",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Buyer Name",
    //   selector: "buyerName",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Buyer Short Name",
    //   selector: "buyerShortName",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Season Id",
    //   selector: "seasonId",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Season Name",
    //   selector: "seasonName",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Year Id",
    //   selector: "yearId",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Year Name",
    //   selector: "yearName",
    //   sortable: true,
    //   wrap: true,
    // },
    {
      name: "Brand Name",
      selector: "brandName",
      sortable: true,
      wrap: true,
    },
    {
      name: "Po No",
      selector: "poNo",
      sortable: true,
      wrap: true,
    },
    {
      name: "Color",
      selector: "color",
      sortable: true,
      wrap: false,
      minWidth: "50px",
      maxWidth: "150px",
    },
    {
      name: "Model No",
      selector: "modelNo",
      sortable: true,
      wrap: false,
    },
    {
      name: "Style Part Name",
      selector: "stylePartName",
      sortable: true,
      wrap: false,
    },
    {
      name: "Order Size",
      selector: "orderSize",
      sortable: true,
      wrap: false,
    },
    {
      name: "Received Date",
      selector: "receivedDate",
      sortable: true,
      wrap: false,
    },
    {
      name: "DEL Date",
      selector: "delDate",
      sortable: true,
      wrap: false,
    },
    {
      name: "Proto No",
      selector: "protoNo",
      sortable: true,
      wrap: false,
    },
    {
      name: "Item Number",
      selector: "sizeCode",
      sortable: true,
      wrap: false,
    },
    {
      name: "GMT Item",
      selector: "gmtItem",
      sortable: true,
      wrap: false,
    },
    {
      name: "Order Qty",
      selector: "orderQty",
      sortable: true,
      wrap: false,
    },
    {
      name: "Delivery Place",
      selector: "DeliveryPlace",
      sortable: true,
      wrap: false,
    },
    {
      name: "Port Of Destination Name",
      selector: "portOfDestinationName",
      sortable: true,
      wrap: false,
    },
    {
      name: "Extraction Po",
      selector: "extractionPo",
      sortable: true,
      wrap: false,
    },
    {
      name: "Cap Type Group",
      selector: "capTypeGroup",
      sortable: true,
      wrap: false,
    },
    // {
    //   name: "Country Name",
    //   selector: "countryName",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Style Id",
    //   selector: "styleId",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Style Name",
    //   selector: "styleName",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Buyer Department",
    //   selector: "buyerDepartment",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Style Description",
    //   selector: "styleDescription",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Sales ContractNo",
    //   selector: "salesContractNo",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Po Type",
    //   selector: "poType",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Shipped Type Name",
    //   selector: "shippedTypeName",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Unit Price",
    //   selector: "unitPrice",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Delivery PlaceId",
    //   selector: "deliveryPlaceId",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Country Id",
    //   selector: "countryId",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Packaging",
    //   selector: "packaging",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Pc Per Carton",
    //   selector: "pcPerCarton",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Order Type Name",
    //   selector: "orderTypeName",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Port Of Loading Name",
    //   selector: "portOfLoadingName",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Order Group",
    //   selector: "orderGroup",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Vas Indicator",
    //   selector: "vasIndicator",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Create Date",
    //   selector: "createDate",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Create By",
    //   selector: "createBy",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Modification Date",
    //   selector: "modificationDate",
    //   sortable: true,
    //   wrap: true,
    // },

    // {
    //   name: "Modified By",
    //   selector: "modifiedBy",
    //   sortable: true,
    //   wrap: true,
    // },
    // {
    //   name: "Total Modified",
    //   selector: "totalModified",
    //   sortable: true,
    //   wrap: true,
    // },
    {
      name: "Benificiery Name",
      selector: "benificieryName",
      sortable: true,
      width: "300px",
      // maxWidth: "100px",
      // wrap: true,
    },

    // {
    //   name: "Action",
    //   width: "250px",
    //   grow: 3,
    //   center: true,
    //   selector: (row) => (
    //     <ul className="list-inline m-0">
    //       <li className="list-inline-item">
    //         {/* <button
    //           className="btn btn-info rounded-0"
    //           onClick={() => handleViews(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Report"
    //         >
    //           <i className="fa fa-eye"></i>
    //         </button> */}

    //         <button
    //           className="btn btn-success m-0 rounded-0"
    //           onClick={() => handleEdit(row)}
    //           type="button"
    //           data-toggle="tooltip"
    //           data-placement="top"
    //           title="Edit"
    //         >
    //           <i className="fa fa-edit"></i>{" "}
    //         </button>
    //         {isdeletePermit === true && (
    //           <button
    //             className="btn btn-danger m-0 rounded-0"
    //             onClick={() => handleDelete(row)}
    //             type="button"
    //             data-toggle="tooltip"
    //             data-placement="top"
    //             title="Delete"
    //           >
    //             <i className="fa fa-trash"></i>
    //           </button>
    //         )}
    //       </li>
    //     </ul>
    //   ),
    //   grow: 3,
    // },
  ];

  const AddNew = () => {
    history.push("/store/pp-meeting-status/meeting-status-create");
  };

  return (
    <>
      <div>
        {/* <div className="col-md-2">
          <button
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={AddNew}
          >
            <i className="fa fa-plus-circle"></i> Add New
          </button>
        </div> */}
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
                    <div className="col-md-4 text-right">
                      <label className="control-label required">Buyer:</label>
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
                            options={buyerOption}
                            onChange={(e) => {
                              setData([]);
                              setClearSelection(!clearSelection);
                              setTotalOrderQty();
                              setSelectedBuyer({
                                label: e.label,
                                value: e.value,
                              });

                              setYearOption([]);
                              setSelectedYear({ label: "", value: "" });

                              setSeasonOption([]);
                              setSelectedSeason({ label: "", value: "" });

                              setStyleOption([]);
                              setSelectedStyle({ label: "", value: "" });

                              setPoOption([]);
                              setSelectedPo({ label: "", value: "" });

                              setColorOption([]);
                              setSelectedColor({ label: "", value: "" });

                              setSizeOption([]);
                              setSelectedSize({ label: "", value: "" });

                              setBuydateOption([]);
                              setSelectedBuydate({ label: "", value: "" });

                              handleChangeBuyer(e.label);
                            }}
                            value={{
                              value: selectedBuyer.value,
                              label: selectedBuyer.label,
                            }}
                          />
                        )}
                        name="buyer"
                        control={control}
                        ref={register({ required: true })}
                        // isDisabled={data.length>0}
                      />
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Year:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="year"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={yearOption}
                              onChange={(e) => {
                                setData([]);
                                setClearSelection(!clearSelection);
                                setTotalOrderQty();
                                setSelectedYear({
                                  label: e.label,
                                  value: e.value,
                                });

                                setSeasonOption([]);
                                setSelectedSeason({ label: "", value: "" });

                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });

                                setPoOption([]);
                                setSelectedPo({ label: "", value: "" });

                                setColorOption([]);
                                setSelectedColor({ label: "", value: "" });

                                setSizeOption([]);
                                setSelectedSize({ label: "", value: "" });

                                setBuydateOption([]);
                                setSelectedBuydate({ label: "", value: "" });

                                handleChangeYear(selectedBuyer.label, e.label);
                                // handleChangeSeason(e.value);

                                // setStyleOption([]);
                                // setSelectedStyle({ label: "", value: "" });
                              }}
                              value={{
                                value: selectedYear.value,
                                label: selectedYear.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Season:
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="season"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={seasonOption}
                              onChange={(e) => {
                                setData([]);
                                setClearSelection(!clearSelection);
                                setTotalOrderQty();
                                setSelectedSeason({
                                  label: e.label,
                                  value: e.value,
                                });

                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });

                                setPoOption([]);
                                setSelectedPo({ label: "", value: "" });

                                setColorOption([]);
                                setSelectedColor({ label: "", value: "" });

                                setSizeOption([]);
                                setSelectedSize({ label: "", value: "" });

                                setBuydateOption([]);
                                setSelectedBuydate({ label: "", value: "" });

                                handleChangeSeason(
                                  selectedBuyer.label,
                                  selectedYear.label,
                                  e.label
                                );

                                setStyleOption([]);
                                setSelectedStyle({ label: "", value: "" });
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
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label required">
                        Style :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="style"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={styleOption}
                              onChange={(e) => {
                                setData([]);
                                setSelectedData([]);
                                setTotalOrderQty();
                                // handleClearRows();
                                setSelectedStyle({
                                  label: e.label,
                                  value: e.value,
                                });
                                setClearSelection(!clearSelection);
                                setPoOption([]);
                                setSelectedPo({ label: "", value: "" });

                                setColorOption([]);
                                setSelectedColor({ label: "", value: "" });

                                setSizeOption([]);
                                setSelectedSize({ label: "", value: "" });

                                setBuydateOption([]);
                                setSelectedBuydate({ label: "", value: "" });

                                handleChangeStyle(
                                  selectedBuyer.label,
                                  selectedYear.label,
                                  selectedSeason.label,
                                  e.label
                                );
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
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label ">Po :</label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="po"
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
                                setData([]);
                                setClearSelection(!clearSelection);
                                setTotalOrderQty();
                                setSelectedPo({
                                  label: e.label,
                                  value: e.value,
                                });

                                setColorOption([]);
                                setSelectedColor({ label: "", value: "" });

                                setSizeOption([]);
                                setSelectedSize({ label: "", value: "" });

                                setBuydateOption([]);
                                setSelectedBuydate({ label: "", value: "" });

                                handleChangePo(
                                  selectedBuyer.label,
                                  selectedYear.label,
                                  selectedSeason.label,
                                  selectedStyle.label,
                                  e.label
                                );
                              }}
                              value={{
                                value: selectedPo.value,
                                label: selectedPo.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label ">
                        Color :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="color"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={colorOption}
                              onChange={(e) => {
                                setData([]);
                                setClearSelection(!clearSelection);
                                setTotalOrderQty();
                                setSelectedColor({
                                  label: e.label,
                                  value: e.value,
                                });

                                setSizeOption([]);
                                setSelectedSize({ label: "", value: "" });

                                setBuydateOption([]);
                                setSelectedBuydate({ label: "", value: "" });

                                handleChangeColor(
                                  selectedBuyer.label,
                                  selectedYear.label,
                                  selectedSeason.label,
                                  selectedStyle.label,
                                  selectedPo.label,
                                  e.label
                                );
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

                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label ">Size :</label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="color"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={sizeOption}
                              onChange={(e) => {
                                setData([]);
                                setClearSelection(!clearSelection);
                                setTotalOrderQty();
                                setSelectedSize({
                                  label: e.label,
                                  value: e.value,
                                });

                                setBuydateOption([]);
                                setSelectedBuydate({ label: "", value: "" });

                                handleChangeSize(
                                  selectedBuyer.label,
                                  selectedYear.label,
                                  selectedSeason.label,
                                  selectedStyle.label,
                                  selectedPo.label,
                                  selectedColor.label,
                                  e.label
                                );
                              }}
                              value={{
                                value: selectedSize.value,
                                label: selectedSize.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="form-group col-md-3">
                  <div className="form-horizontal">
                    <div className="row form-group">
                      <label className="col-md-4  control-label ">
                        Buy Date :
                      </label>
                      <div className="col-md-8">
                        <Controller
                          control={control}
                          name="buydate"
                          render={() => (
                            <Select
                              styles={{
                                menu: (provided) => ({
                                  ...provided,
                                  zIndex: 9999,
                                }),
                              }}
                              options={buydateOption}
                              onChange={(e) => {
                                setData([]);
                                setClearSelection(!clearSelection);
                                setTotalOrderQty();
                                setSelectedBuydate({
                                  label: e.label,
                                  value: e.value,
                                });
                              }}
                              value={{
                                value: selectedBuydate.value,
                                label: selectedBuydate.label,
                              }}
                            />
                          )}
                          ref={register}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-3">
                  <div className="row">
                    <div className="col-lg-4 text-right">
                      <label className="control-label required">
                        Assign Factory:
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <Controller
                        render={({ onChange, value }) => (
                          <Select
                            styles={{
                              menu: (provided) => ({
                                ...provided,
                                zIndex: 9999,
                              }),
                            }}
                            options={companyOption}
                            onChange={(e) => {
                              onChange(e.label);

                              setSelectedCompany({
                                label: e.label,
                                value: e.value,
                              });
                            }}
                            value={{
                              value: selectedCompany.value,
                              label: selectedCompany.label,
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
                      <label className="control-label ">
                        Total Order Qty:{" "}
                      </label>
                    </div>
                    <div className="col-lg-8">
                      <input
                        type="totalOrderQty"
                        style={inputStyle}
                        name="totalOrderQty"
                        id="totalOrderQty"
                        defaultValue={totalOrderQty}
                        onChange={(e) => {
                          setTotalOrderQty(totalOrderQty);
                        }}
                        ref={register}
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <div className="form-group col-md-6">
                  <div className="col-md-6 pull-right">
                    <button
                      id="btnAddNew"
                      className="btn btn-primary"
                      type="button"
                      onClick={() => {
                        loadPoList(
                          selectedBuyer.label ? selectedBuyer.label : "0",
                          selectedYear.label ? selectedYear.label : "0",
                          selectedSeason.label ? selectedSeason.label : "0",
                          selectedStyle.label ? selectedStyle.label : "0",
                          selectedPo.label ? selectedPo.label : "0",
                          selectedColor.label ? selectedColor.label : "0",
                          selectedSize.label ? selectedSize.label : "0",
                          selectedBuydate.label ? selectedBuydate.label : "0",
                          selectedCompany.value ? selectedCompany.value : 0
                        );
                      }}
                    >
                      <i className="fa fa-search"></i> Find
                    </button>
                    <button
                      id="btnreset"
                      className="btn btn-danger"
                      type="button"
                      onClick={resetForm}
                    >
                      <i className="fa fa-repeat"></i> Reset
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <br />

        {data.length > 0 && (
          <>
            {/* <div className="tab-content"> */}
            <DataTable
              title="PO Received"
              columns={columns}
              data={data}
              highlightOnHover
              // pagination
              // paginationServer
              selectableRows
              selectedRows={selectedData}
              onSelectedRowsChange={handleChange}
              clearSelectedRows={clearSelection}
              fixedHeader
              fixedHeaderScrollHeight="50vh"
              // paginationTotalRows={data.totalCount}
              // paginationPerPage={countPerPage}
              // touchScrollEnabled={true}
              // paginationComponentOptions={{
              //   noRowsPerPage: true,
              // }}
              // onChangePage={(page) => setPage(page)}
              customStyles={customStyles}
            />
            {/* </div> */}

            <br />
            <div>
              <button
                className="btn btn-success pull-right"
                onClick={() => handleProcess()}
              >
                <i className="fa fa-refresh"> </i> Receive
              </button>
            </div>
          </>
        )}
      </div>
    </>
  );
}
export default HO_Po_Received;
