import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import makeAnimated from "react-select/animated";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import { toast } from "react-toastify";
import jwt_decode from "jwt-decode";
import { Button, Modal } from "react-bootstrap";
import { data } from "jquery";
import { confirmAlert } from "react-confirm-alert";
import ImageBaseURL from "src/axios/ImageUrl";

function a11yProps(index) {
  return {
    id: `full-width-tab-${index}`,
    "aria-controls": `full-width-tabpanel-${index}`,
  };
}

function HoSampleBomHistEdit() {
  const { Id ,Status} = useParams();

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
    expandButton: {
      minWidth: "auto",
      padding: "2px",
      marginLeft: "5px",
      background: "none",
      border: "none",
      cursor: "pointer",
      fontSize: "14px",
      textDecoration: "none",
      "&:hover": {
        textDecoration: "none",
      },
    },
    descriptionCell: {
      whiteSpace: "normal",
      wordWrap: "break-word",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between", // Align text left & button to the right
    },
  }));

  const history = useHistory();

  const inputStyle = {
    width: "100%",
    height: "40px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "black",
    backgroundColor: "white",
  };

  const inputStyleTabColumn = {
    width: "100%",
    height: "30px",
    border: "1.5px solid #F45AA6",
    // border: "1px solid #ced4da",
    borderRadius: "5px",
    color: "black",
    backgroundColor: "white",
  };

  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      //resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );

  const animatedComponents = makeAnimated();
  const ClearIndicatorStyles = (base, state) => ({
    ...base,
    cursor: "pointer",
    color: state.isFocused ? "blue" : "black",
  });

  const globalValue = useContext(GlobalValue);
  const [value, setValue] = React.useState(0);

  const theme = useTheme();
  // first part
  const [materialDate, setMaterialDate] = useState(null);
  const [merchantReqNo, setMerchantReqNo] = useState(null);
  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: 0,
  });
  const [selectedR3Code, setSelectedR3Code] = useState({
    label: "",
    value: 0,
  });

  // const [requisitionData, setRequisitionData] = useState([]);
  const [selectedRequisition, setSelectedRequisition] = useState({
    label: "",
    value: 0,
  });

  const [materialStatusData, setMaterialStatusData] = useState([
    { label: "Actual", value: 1 },
    { label: "Available", value: 2 },
    { label: "Other Buyer", value: 3 },
    { label: "New", value: 4 },
  ]);

  const [selectedMaterialStatus, setSelectedMaterialStatus] = useState({
    label: "",
    value: 0,
  });

  //**************************** Fabric Requisition
  const [fabricData, setFabricData] = useState([]);
  const [data, setData] = useState([]);
  const [data2, setData2] = useState([]);
  // const [filters, setFilters] = useState([]);
  const [filters, setFilters] = useState({});
  const [uniqueData, setUniqueData] = useState([]);
  const [gridDetailData, setGridDetailData] = useState([]);
  //**************************** Pattern
  const token = localStorage.getItem("token");
  var decoded = jwt_decode(token);

  //**************************** Image

  useEffect(() => {
    // loadRequisition();
    GetByID();
  }, []);

  const postSaveFn = () => {
    debugger;
    var fdata = [];
    var notToSave = 0;

    if (filteredData.length > 0) {
      filteredData.forEach((e) => {
        fdata.push({
          id: e.Id || 0,
          status: e.Status,
          itemid: e.ItemGroupId,
          itemcategoryid: e.ItemCategoryId,
          itemtypeid: 0,
          placement_partid: e.placementid,
          fabitem_color_pantoncode: e.ItemColorCode,
          fabgridvalue_colorname: e.ItemColor,
          dsmcode: e.DsmCode,
          fabric_model_pdm_sundrisecode: e.ItemPDMCode,
          component_description: e.ItemDescription,
          consumption: e.Consumption || 0,
          uomid: e.UomId,
          sizelist: "",
          sizeidlist: "",
          active: e.ac,
          hobomid: e.CombineId,
          factrequirementdetailsid: e.FactoryMaterialId || 0,
        });
      });
    }

    if (filteredData.length > 0) {
      var masterData = {};
      masterData.id = 0;
      masterData.horequisitionid = filteredData[0].RequisitionId;
      masterData.factoryrequisitionid = filteredData[0].factoryrequisitionid;
      masterData.requisitionno = filteredData[0].requisitionno;
      masterData.collectiontype = "Ho Data";
      masterData.remarks = "";
      masterData.active = 1;

      masterData.detailsData = fdata;

      const master = { ...masterData, ...globalValue };

      instance
        .post(
          "materialcollection/Str_SampleBom_Update_to_Collection",
          JSON.stringify(master)
        )
        .then((res) => {
          // backToList();
          // toast.success("Successfully Saved");
          var delayInMilliseconds = 1000;
          toast.success("Successfully Saved");
          setTimeout(function () {
            backToList();
            // resetForm();
          }, delayInMilliseconds);
        })
        .catch((error) => console.log(error));
    } else {
      toast.error("Please select a data to update");
    }
  };

  const GetByID = async () => {
    debugger;
    return instance
      .post(
        `hoRequisition/get_Smp_ho_sample_Req_Data_Update_by_id/${encodeURIComponent(
          Id
        )}`
      )

      .then((res) => {
        debugger;
        var result = JSON.parse(res.data.res);
        if (result) {
          var detailsData = result[0]?.detailsData;
          const unique = detailsData.filter(
            (elem, index) =>
              detailsData.findIndex((obj) => obj.Status == elem.Status) == index
          );
          var sortData = unique.sort((a, b) => a.Status - b.Status);

          setUniqueData([...sortData]);
          setGridDetailData(detailsData);
          setData(result);
          setData2(result[0]?.detailsData);

          setSelectedRequisition({
            label: result[0].requisitionno,
            value: result[0].requisitionid,
          });
          setSelectedR3Code({
            label: result[0].model,
            value: result[0].requisitionid,
          });
          setSelectedGmtColor({
            label: result[0].colorname,
            value: result[0].colorid,
          });
          setMaterialDate(result[0].reqdate);
          setMerchantReqNo(result[0].merchantreqno);
          //  setFabricData(result[0].fabricDetails);
        } else {
          toast.error("No Data Found");
        }
      });
  };

  // ********************Accessorise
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

  const filteredData = data2.filter((row) => {
    const groupFilters = filters[row.Status] || {}; // Get filters for this group
    return Object.keys(groupFilters).every((key) => {
      const rowValue = row[key] ? String(row[key]).toLowerCase() : "";
      const filterValue = groupFilters[key]
        ? groupFilters[key].toLowerCase()
        : "";
      return rowValue.includes(filterValue);
    });
  });

  const handleFilterChange = (field, value, Status) => {
    debugger;
    setFilters((prev) => ({
      ...prev,
      [Status]: {
        ...prev[Status], // Keep other filters for this group
        [field]: value, // Update the specific field
      },
    }));

    setTimeout(() => {
      const inputField = document.getElementById(`${field}-${Status}`); // Unique ID
      if (inputField) {
        inputField.focus();
      }
    }, 0);
  };

  const getColor = (aSideValue, bSideValue, status) => {
    debugger;
    if (status == "UPDATE DATA" && aSideValue != bSideValue) {
      return "red";
    } else {
      return "#000000";
    }
  };

  // var columns = [
  const getColumns = (Status) => [
    {
      title: "SL",
      field: "sl",
      width: 60,
      render: (rowData) =>
        rowData.tableData.id + 1 ? rowData.tableData.id + 1 : 1,
      filtering: false,
      cellStyle: {
        position: "sticky",
        left: 0,
        height: 10,
        background: "#fff",
        zIndex: 999,

        padding: "0px",
        color: "#000000",
        height: 10,
        textAlign: "center",
        fontWeight: "boalder",
      },
      headerStyle: {
        position: "sticky",
        left: 0,
        backgroundColor: "#3c8dbc",
        color: "#fff",
        zIndex: 1001,
        top: "0",
        height: 15,
        fontSize: "15px",
        textAlign: "center",
        padding: "0px",
      },
      filterCellStyle: {
        position: "sticky",
        left: 0,
        background: "#f5f5f5",
        zIndex: 1001,
      },
    },

    //     {
    //       title: "Prev. Gmt Color",
    //       field: "GmtColor_Old",
    //       width: 150,
    //       filterComponent: () => {
    //         const fieldId = `GmtColor_Old-${Status}`;
    //         const groupFilter = filters[Status] || {};
    //         return (
    //           <input
    //             type="text"
    //             id={fieldId}
    //             value={groupFilter.GmtColor_Old || ""}
    //             onChange={(e) =>
    //               handleFilterChange("GmtColor_Old", e.target.value, Status)
    //             }
    //             style={filterInputStyle}
    //           />
    //         );
    //       },
    //     },
    //     {
    //       title: "Gmt Color",
    //       field: "GmtColor",
    //       width: 150,
    //  render: (rowData) => {
    //     const isChanged = rowData.GmtColor !== rowData.GmtColor_Old;
    //     const color = isChanged ? "red" : "inherit";
    //     return (
    //       <span style={{ color }}>
    //        {rowData.GmtColor}
    //       </span>
    //     );
    //   },
    //       filterComponent: () => {
    //         const fieldId = `GmtColor-${Status}`;
    //         const groupFilter = filters[Status] || {};
    //         return (
    //           <input
    //             type="text"
    //             id={fieldId}
    //             value={groupFilter.GmtColor || ""}
    //             onChange={(e) =>
    //               handleFilterChange("GmtColor", e.target.value, Status)
    //             }
    //             style={filterInputStyle}
    //           />
    //         );
    //       },
    //     },

    //   {
    //     title: "Prev. Item Group",
    //     field: "ItemGroupName_Old",
    //     width: 150,
    //     filterComponent: () => {
    //       const fieldId = `ItemGroupName_Old-${Status}`;
    //       const groupFilter = filters[Status] || {};
    //       return (
    //         <input
    //           type="text"
    //           id={fieldId}
    //           value={groupFilter.ItemGroupName_Old || ""}
    //           onChange={(e) =>
    //             handleFilterChange("ItemGroupName_Old", e.target.value, Status)
    //           }
    //           style={filterInputStyle}
    //         />
    //       );
    //     },
    //   },
    //   {
    //     title: "Item Group",
    //     field: "ItemGroupName",
    //     width: 150,

    //      render: (rowData) => {
    //   const isChanged = rowData.GmtColor !== rowData.GmtColor_Old;
    //   const color = isChanged ? "red" : "inherit";
    //   return (
    //     <span style={{ color }}>
    //      {rowData.GmtColor}
    //     </span>
    //   );
    // },
    //     filterComponent: () => {
    //       const fieldId = `ItemGroupName-${Status}`;
    //       const groupFilter = filters[Status] || {};
    //       return (
    //         <input
    //           type="text"
    //           id={fieldId}
    //           value={groupFilter.ItemGroupName || ""}
    //           onChange={(e) =>
    //             handleFilterChange("ItemGroupName", e.target.value, Status)
    //           }
    //           style={filterInputStyle}
    //         />
    //       );
    //     },
    //   },
    {
      title: "Prev. Item Category",
      field: "CategoryName_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `CategoryName_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.CategoryName_Old || ""}
            onChange={(e) =>
              handleFilterChange("CategoryName_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Item Category",
      field: "CategoryName",
      width: 150,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.CategoryName,
      //     rowData.CategoryName_Old,
      //     rowData.Status
      //   ),
      // }),
      render: (rowData) => {
        const isChanged =
          rowData.CategoryName !== rowData.CategoryName_Old &&
          parseInt(rowData.Id_Old) > 0;
        const color = isChanged ? "red" : "inherit";
        return <span style={{ color }}>{rowData.CategoryName}</span>;
      },
      filterComponent: () => {
        const fieldId = `CategoryName-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.CategoryName || ""}
            onChange={(e) =>
              handleFilterChange("CategoryName", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Item Name",
      field: "ItemName_Old",
      width: 150,
      render: (rowData) =>
        renderEllipsisCell(rowData.ItemName_Old, 150, rowData.Id_Old),
      filterComponent: () => {
        const fieldId = `ItemName_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemName_Old || ""}
            onChange={(e) =>
              handleFilterChange("ItemName_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Item Name",
      field: "ItemName",
      width: 150,
      render: (rowData) => (
        <EllipsisCell
          text={rowData.ItemName}
          oldText={rowData.ItemName}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `ItemName-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemName || ""}
            onChange={(e) =>
              handleFilterChange("ItemName", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Item PDM",
      field: "ItemPDMCode_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `ItemPDMCode_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemPDMCode_Old || ""}
            onChange={(e) =>
              handleFilterChange("ItemPDMCode_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Item PDM",
      field: "ItemPDMCode",
      width: 150,
      render: (rowData) => (
        <EllipsisCell
          text={rowData.ItemPDMCode}
          oldText={rowData.ItemPDMCode_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `ItemPDMCode-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemPDMCode || ""}
            onChange={(e) =>
              handleFilterChange("ItemPDMCode", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Placement",
      field: "Placement_Old",
      width: 300,
      render: (rowData) => <ExpandableText text={rowData.Placement_Old} />,
      filterComponent: () => {
        const fieldId = `Placement_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.Placement_Old || ""}
            onChange={(e) =>
              handleFilterChange("Placement_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Placement",
      field: "Placement",
      width: 300,

      render: (rowData) => {
        const isChanged =
          rowData.Placement !== rowData.Placement_Old &&
          parseInt(rowData.Id_Old) > 0;
        const color = isChanged ? "red" : "inherit";
        return (
          <span style={{ color }}>
            <ExpandableText text={rowData.Placement} />
          </span>
        );
      },
      filterComponent: () => {
        const fieldId = `Placement-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.Placement || ""}
            onChange={(e) =>
              handleFilterChange("Placement", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. R3Code",
      field: "R3Code_Old",
      width: 150,
      render: (rowData) =>
        renderEllipsisCell(rowData.R3Code_Old, 150, rowData.Id_Old),
      filterComponent: () => {
        const fieldId = `R3Code_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.R3Code_Old || ""}
            onChange={(e) =>
              handleFilterChange("R3Code_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "R3Code",
      field: "R3Code",
      width: 150,

      render: (rowData) => (
        <EllipsisCell
          text={rowData.R3Code}
          oldText={rowData.R3Code_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),

      filterComponent: () => {
        const fieldId = `R3Code-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.R3Code || ""}
            onChange={(e) =>
              handleFilterChange("R3Code", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Dsm Code",
      field: "DsmCode_Old",
      width: 150,
      render: (rowData) =>
        renderEllipsisCell(rowData.DsmCode_Old, 150, rowData.Id_Old),
      filterComponent: () => {
        const fieldId = `DsmCode_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.DsmCode_Old || ""}
            onChange={(e) =>
              handleFilterChange("DsmCode_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Dsm Code",
      field: "DsmCode",
      width: 150,
      render: (rowData) => (
        <EllipsisCell
          text={rowData.DsmCode}
          oldText={rowData.DsmCode_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `DsmCode-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.DsmCode || ""}
            onChange={(e) =>
              handleFilterChange("DsmCode", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Item Desc",
      field: "ItemDescription_Old",
      width: 310,
      render: (rowData) => (
        <ExpandableText text={rowData.ItemDescription_Old} />
      ),
      filterComponent: () => {
        const fieldId = `ItemDescription_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemDescription_Old || ""}
            onChange={(e) =>
              handleFilterChange("ItemDescription_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Item Desc",
      field: "ItemDescription",
      width: 310,

      render: (rowData) => (
        <EllipsisCell
          text={rowData.ItemDescription}
          oldText={rowData.ItemDescription_Old}
          width={310}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `ItemDescription-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemDescription || ""}
            onChange={(e) =>
              handleFilterChange("ItemDescription", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Actual Desc",
      field: "ActualDescription_Old",
      width: 280,
      render: (rowData) => (
        <ExpandableText text={rowData.ActualDescription_Old} />
      ),
      filterComponent: () => {
        const fieldId = `ActualDescription_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ActualDescription_Old || ""}
            onChange={(e) =>
              handleFilterChange(
                "ActualDescription_Old",
                e.target.value,
                Status
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Actual Desc",
      field: "ActualDescription",
      width: 280,
      render: (rowData) => (
        <EllipsisCell
          text={rowData.ActualDescription}
          oldText={rowData.ActualDescription_Old}
          width={280}
        />
      ),
      filterComponent: () => {
        const fieldId = `ActualDescription-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ActualDescription || ""}
            onChange={(e) =>
              handleFilterChange("ActualDescription", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Item Color",
      field: "ItemColor_Old",
      width: 160,
      render: (rowData) =>
        renderEllipsisCell(rowData.ItemColor_Old, 160, rowData.Id_Old),
      filterComponent: () => {
        const fieldId = `ItemColor_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemColor_Old || ""}
            onChange={(e) =>
              handleFilterChange("ItemColor_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Item Color",
      field: "ItemColor",
      width: 150,
      render: (rowData) => (
        <EllipsisCell
          text={rowData.ItemColor}
          oldText={rowData.ItemColor_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `ItemColor-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemColor || ""}
            onChange={(e) =>
              handleFilterChange("ItemColor", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Item Color Code",
      field: "ItemColorCode_Old",
      width: 170,
      filterComponent: () => {
        const fieldId = `ItemColorCode_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemColorCode_Old || ""}
            onChange={(e) =>
              handleFilterChange("ItemColorCode_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Item Color Code",
      field: "ItemColorCode",
      width: 150,
       render: (rowData) => (
        <EllipsisCell
          text={rowData.ItemColorCode}
          oldText={rowData.ItemColorCode_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `ItemColorCode-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemColorCode || ""}
            onChange={(e) =>
              handleFilterChange("ItemColorCode", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Buyer Consumption",
      field: "BuyerConsumption_Old",
      width: 190,
     
      filterComponent: () => {
        const fieldId = `BuyerConsumption_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.BuyerConsumption_Old || ""}
            onChange={(e) =>
              handleFilterChange("BuyerConsumption_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Buyer Consumption",
      field: "BuyerConsumption",
      width: 160,
       render: (rowData) => (
        <EllipsisCell
          text={rowData.BuyerConsumption}
          oldText={rowData.BuyerConsumption_Old}
          width={160}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `BuyerConsumption-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.BuyerConsumption || ""}
            onChange={(e) =>
              handleFilterChange("BuyerConsumption", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Consumption",
      field: "Consumption_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `Consumption_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.Consumption_Old || ""}
            onChange={(e) =>
              handleFilterChange("Consumption_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Consumption",
      field: "Consumption",
      width: 150,
       render: (rowData) => (
        <EllipsisCell
          text={rowData.Consumption}
          oldText={rowData.Consumption_Old}
          width={160}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `Consumption-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.Consumption || ""}
            onChange={(e) =>
              handleFilterChange("Consumption", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. MUN",
      field: "MeasurementUnitShortName_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `MeasurementUnitShortName_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.MeasurementUnitShortName_Old || ""}
            onChange={(e) =>
              handleFilterChange(
                "MeasurementUnitShortName_Old",
                e.target.value,
                Status
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "MUN",
      field: "MeasurementUnitShortName",
      width: 150,
       render: (rowData) => (
        <EllipsisCell
          text={rowData.MeasurementUnitShortName}
          oldText={rowData.MeasurementUnitShortName_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `MeasurementUnitShortName-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.MeasurementUnitShortName || ""}
            onChange={(e) =>
              handleFilterChange(
                "MeasurementUnitShortName",
                e.target.value,
                Status
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Item Size Unit",
      field: "ItemSizeWithUnit_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `ItemSizeWithUnit_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemSizeWithUnit_Old || ""}
            onChange={(e) =>
              handleFilterChange("ItemSizeWithUnit_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Item Size Unit",
      field: "ItemSizeWithUnit",
      width: 150,
       render: (rowData) => (
        <EllipsisCell
          text={rowData.ItemSizeWithUnit}
          oldText={rowData.ItemSizeWithUnit_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `ItemSizeWithUnit-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemSizeWithUnit || ""}
            onChange={(e) =>
              handleFilterChange("ItemSizeWithUnit", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Wastage %",
      field: "WastagePercentage_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `WastagePercentage_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.WastagePercentage_Old || ""}
            onChange={(e) =>
              handleFilterChange(
                "WastagePercentage_Old",
                e.target.value,
                Status
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Wastage %",
      field: "WastagePercentage",
      width: 150,
      render: (rowData) => (
        <EllipsisCell
          text={rowData.WastagePercentage}
          oldText={rowData.WastagePercentage_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `WastagePercentage-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.WastagePercentage || ""}
            onChange={(e) =>
              handleFilterChange("WastagePercentage", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Required Qty",
      field: "RequiredQty_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `RequiredQty_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.RequiredQty_Old || ""}
            onChange={(e) =>
              handleFilterChange("RequiredQty_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Required Qty",
      field: "RequiredQty",
      width: 150,
       render: (rowData) => (
        <EllipsisCell
          text={rowData.RequiredQty}
          oldText={rowData.RequiredQty_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `RequiredQty-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.RequiredQty || ""}
            onChange={(e) =>
              handleFilterChange("RequiredQty", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Total Qty",
      field: "TotalQty_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `TotalQty_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.TotalQty_Old || ""}
            onChange={(e) =>
              handleFilterChange("TotalQty_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Total Qty",
      field: "TotalQty",
      width: 150,
       render: (rowData) => (
        <EllipsisCell
          text={rowData.TotalQty}
          oldText={rowData.TotalQty_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `TotalQty-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.TotalQty || ""}
            onChange={(e) =>
              handleFilterChange("TotalQty", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Check Match Info",
      field: "CheckMatchingInformation_Old",
      width: 200,
      filterComponent: () => {
        const fieldId = `CheckMatchingInformation_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.CheckMatchingInformation_Old || ""}
            onChange={(e) =>
              handleFilterChange(
                "CheckMatchingInformation_Old",
                e.target.value,
                Status
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Check Match Info",
      field: "CheckMatchingInformation",
      width: 150,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.CheckMatchingInformation,
      //     rowData.CheckMatchingInformation_Old,
      //     rowData.Status
      //   ),
      // }),
      filterComponent: () => {
        const fieldId = `CheckMatchingInformation-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.CheckMatchingInformation || ""}
            onChange={(e) =>
              handleFilterChange(
                "CheckMatchingInformation",
                e.target.value,
                Status
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Design Repetition",
      field: "DesignRepetition_Old",
      width: 180,
      filterComponent: () => {
        const fieldId = `DesignRepetition_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.DesignRepetition_Old || ""}
            onChange={(e) =>
              handleFilterChange("DesignRepetition_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Design Repetition",
      field: "DesignRepetition",
      width: 150,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.DesignRepetition,
      //     rowData.DesignRepetition_Old,
      //     rowData.Status
      //   ),
      // }),
      filterComponent: () => {
        const fieldId = `DesignRepetition-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.DesignRepetition || ""}
            onChange={(e) =>
              handleFilterChange("DesignRepetition", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Remarks",
      field: "Remarks_Old",
      width: 150,
      render: (rowData) =>
        renderEllipsisCell(rowData.Remarks_Old, 150, rowData.Id_Old),
      filterComponent: () => {
        const fieldId = `Remarks_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.Remarks_Old || ""}
            onChange={(e) =>
              handleFilterChange("Remarks_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Remarks",
      field: "Remarks",
      width: 150,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(rowData.Remarks, rowData.Remarks_Old, rowData.Status),
      // }),
      render: (rowData) =>
        renderEllipsisCell(rowData.Remarks, 150, rowData.Id_Old),
      filterComponent: () => {
        const fieldId = `Remarks-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.Remarks || ""}
            onChange={(e) =>
              handleFilterChange("Remarks", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. FC History",
      field: "FCHistory_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `FCHistory_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.FCHistory_Old || ""}
            onChange={(e) =>
              handleFilterChange("FCHistory_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "FC History",
      field: "FCHistory",
      width: 150,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.FCHistory,
      //     rowData.FCHistory_Old,
      //     rowData.Status
      //   ),
      // }),
      filterComponent: () => {
        const fieldId = `FCHistory-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.FCHistory || ""}
            onChange={(e) =>
              handleFilterChange("FCHistory", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Item Status",
      field: "ItemStatus_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `ItemStatus_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemStatus_Old || ""}
            onChange={(e) =>
              handleFilterChange("ItemStatus_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Item Status",
      field: "ItemStatus",
      width: 150,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.ItemStatus,
      //     rowData.ItemStatus_Old,
      //     rowData.Status
      //   ),
      // }),
      filterComponent: () => {
        const fieldId = `ItemStatus-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.ItemStatus || ""}
            onChange={(e) =>
              handleFilterChange("ItemStatus", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Gmt Size",
      field: "GmtSize_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `GmtSize_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.GmtSize_Old || ""}
            onChange={(e) =>
              handleFilterChange("GmtSize_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Gmt Size",
      field: "GmtSize",
      width: 150,
       render: (rowData) => (
        <EllipsisCell
          text={rowData.GmtSize}
          oldText={rowData.GmtSize_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `GmtSize-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.GmtSize || ""}
            onChange={(e) =>
              handleFilterChange("GmtSize", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Source Of Material",
      field: "SourceOfMaterial_Old",
      width: 200,
      filterComponent: () => {
        const fieldId = `SourceOfMaterial_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.SourceOfMaterial_Old || ""}
            onChange={(e) =>
              handleFilterChange("SourceOfMaterial_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Source Of Material",
      field: "SourceOfMaterial",
      width: 200,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.SourceOfMaterial,
      //     rowData.SourceOfMaterial_Old,
      //     rowData.Status
      //   ),
      // }),
      filterComponent: () => {
        const fieldId = `SourceOfMaterial-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.SourceOfMaterial || ""}
            onChange={(e) =>
              handleFilterChange("SourceOfMaterial", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Store Inhand Item Qty",
      field: "StoreInhandItemQty_Old",
      width: 220,
      filterComponent: () => {
        const fieldId = `StoreInhandItemQty_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.StoreInhandItemQty_Old || ""}
            onChange={(e) =>
              handleFilterChange(
                "StoreInhandItemQty_Old",
                e.target.value,
                Status
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Store Inhand Item Qty",
      field: "StoreInhandItemQty",
      width: 200,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.StoreInhandItemQty,
      //     rowData.StoreInhandItemQty_Old,
      //     rowData.Status
      //   ),
      // }),
      filterComponent: () => {
        const fieldId = `StoreInhandItemQty-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.StoreInhandItemQty || ""}
            onChange={(e) =>
              handleFilterChange("StoreInhandItemQty", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Material Provided Date",
      field: "MaterialProvidedDate_Old",
      width: 230,
      filterComponent: () => {
        const fieldId = `MaterialProvidedDate_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.MaterialProvidedDate_Old || ""}
            onChange={(e) =>
              handleFilterChange(
                "MaterialProvidedDate_Old",
                e.target.value,
                Status
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Material Provided Date",
      field: "MaterialProvidedDate",
      width: 200,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.MaterialProvidedDate,
      //     rowData.MaterialProvidedDate_Old,
      //     rowData.Status
      //   ),
      // }),
      filterComponent: () => {
        const fieldId = `MaterialProvidedDate-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.MaterialProvidedDate || ""}
            onChange={(e) =>
              handleFilterChange("MaterialProvidedDate", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Awb No",
      field: "AwbNo_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `AwbNo_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.AwbNo_Old || ""}
            onChange={(e) =>
              handleFilterChange("AwbNo_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Awb No",
      field: "AwbNo",
      width: 150,
        render: (rowData) => (
        <EllipsisCell
          text={rowData.AwbNo}
          oldText={rowData.AwbNo_Old}
          width={150}
          oldid={rowData.Id_Old}
        />
      ),
      filterComponent: () => {
        const fieldId = `AwbNo-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.AwbNo || ""}
            onChange={(e) =>
              handleFilterChange("AwbNo", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Store Concern Person",
      field: "StoreConcernPerson_Old",
      width: 220,
      filterComponent: () => {
        const fieldId = `StoreConcernPerson_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.StoreConcernPerson_Old || ""}
            onChange={(e) =>
              handleFilterChange(
                "StoreConcernPerson_Old",
                e.target.value,
                Status
              )
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Store Concern Person",
      field: "StoreConcernPerson",
      width: 200,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.StoreConcernPerson,
      //     rowData.StoreConcernPerson_Old,
      //     rowData.Status
      //   ),
      // }),
      filterComponent: () => {
        const fieldId = `StoreConcernPerson-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.StoreConcernPerson || ""}
            onChange={(e) =>
              handleFilterChange("StoreConcernPerson", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Delivery Qty",
      field: "DeliveryQty_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `DeliveryQty_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.DeliveryQty_Old || ""}
            onChange={(e) =>
              handleFilterChange("DeliveryQty_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Delivery Qty",
      field: "DeliveryQty",
      width: 150,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.DeliveryQty,
      //     rowData.DeliveryQty_Old,
      //     rowData.Status
      //   ),
      // }),
      filterComponent: () => {
        const fieldId = `DeliveryQty-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.DeliveryQty || ""}
            onChange={(e) =>
              handleFilterChange("DeliveryQty", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },

    {
      title: "Prev. Sending Date",
      field: "SendingDate_Old",
      width: 150,
      filterComponent: () => {
        const fieldId = `SendingDate_Old-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.SendingDate_Old || ""}
            onChange={(e) =>
              handleFilterChange("SendingDate_Old", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
    {
      title: "Sending Date",
      field: "SendingDate",
      width: 150,
      // cellStyle: (cellValue, rowData) => ({
      //   color: getColor(
      //     rowData.SendingDate,
      //     rowData.SendingDate_Old,
      //     rowData.Status
      //   ),
      // }),
      filterComponent: () => {
        const fieldId = `SendingDate-${Status}`;
        const groupFilter = filters[Status] || {};
        return (
          <input
            type="text"
            id={fieldId}
            value={groupFilter.SendingDate || ""}
            onChange={(e) =>
              handleFilterChange("SendingDate", e.target.value, Status)
            }
            style={filterInputStyle}
          />
        );
      },
    },
  ];

  const ExpandableText = ({ text }) => {
    const [expanded, setExpanded] = useState(false);
    const classes = useStyles();
    const previewText = text?.length > 30 ? text?.substring(0, 30) : text;

    return (
      <div className={classes.descriptionCell}>
        <span>
          {expanded ? text : previewText}
          {text?.length > 30 && !expanded && "…"}
          {text?.length > 30 && (
            <Button
              variant="link"
              className={classes.expandButton}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "➖" : "➕"}
            </Button>
          )}
        </span>
      </div>
    );
  };

  const EllipsisCell = ({ text, oldText, width = 150, oldid }) => {
    const isChanged =
      oldText !== undefined && text !== oldText && parseInt(oldid) > 0;
    return (
      <div
        style={{
          maxWidth: `${width}px`,
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          cursor: "pointer",
          color: isChanged ? "red" : "inherit",
        }}
        title={text || ""}
      >
        {text || ""}
      </div>
    );
  };

  const renderEllipsisCell = (text, width = 150, oldid) => (
    <div
      style={{
        maxWidth: `${width}px`,
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        cursor: "pointer",
      }}
      title={text || ""}
    >
      {text || ""}
    </div>
  );

  const backToList = () => {
    window.close();
    reset();
  };

  const resetForm = (e) => {
    setSelectedRequisition({ value: 0, label: "" });

    setMaterialDate(null);
  };

  const pageReload = () => {
    window.location.reload(false);
  };

  /********************Image Upload***********************/

  return (
    <>
      <ToastLoad />
      <div className="card">
        <div
          className="card-body"
          style={{ backgroundColor: "#b6e2b6", paddingTop: "2px" }}
        >
          <div className="form-row pt-1">
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Buyer:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={data[0]?.BuyerName}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Year:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={data[0]?.Year}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Season:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={data[0]?.SeasonName}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label">Style:</label>
                </div>
                <div className="col-md-8 ">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="merchantReqNo"
                    value={data[0]?.StyleName}
                    ref={register({ required: true })}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-3">
              <div className="row">
                <div className="col-md-4 text-right">
                  <label className="control-label required">Req No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    readOnly
                    type="text"
                    style={inputStyle}
                    name="materialDate"
                    // value={requisitionDate}
                    value={data[0]?.RequisitionNo}
                    ref={register}
                  />
                </div>
              </div>
            </div>
            <div className="form-group col-md-9">
              <div className="pull-right">
                <button
                  type="button"
                  className="btn btn-info"
                  onClick={backToList}
                  style={{ borderRadius: "4px" }}
                >
                  <i className="fa fa-arrow-left"> </i> Back
                </button>
              </div>
            </div>
          </div>
        </div>

        {uniqueData?.length > 0 && filteredData?.length > 0
          ? uniqueData?.map((element, idx, arr) => {
              return (
                <div
                  className="form-group col-md-12"
                  style={{ borderTop: "5px solid black", paddingTop: "10px" }}
                >
                  <h2 style={{ fontWeight: "bold" }}>{element.Status}</h2>
                  <div>
                    <MaterialTable
                      icons={tableIcons}
                      title="GRN Item List"
                      columns={getColumns(element.Status)}
                      data={filteredData.filter(
                        (c) => c.Status == element.Status
                      )}
                      style={{
                        whiteSpace: "pre",
                        overflowY: "auto",
                        overflowX: "auto",
                        textOverflow: "ellipsis",
                      }}
                      localization={{
                        toolbar: {
                          exportCSVName: "Export Excel",
                          exportPDFName: "Export PDF",
                        },
                      }}
                      options={{
                        selection: false,
                        paging: false,
                        toolbar: false,
                        search: false,
                        filtering: true,
                        tableLayout: "fixed",
                        headerStyle: {
                          padding: "0px",
                          position: "sticky",
                          top: "0",
                          backgroundColor: "#3c8dbc",
                          color: "#fff",
                          height: 15,

                          fontSize: "15px",
                          textAlign: "center",
                        },
                        cellStyle: {
                          padding: "0px",
                          position: "sticky",
                          color: "#000000",
                          height: 10,
                          textAlign: "center",
                          fontWeight: "boalder",
                        },

                        rowStyle: {
                          height: 10,
                          padding: 2,
                        },
                        filterCellStyle: {
                          position: "sticky",
                          top: 15,
                          background: "#f5f5f5",
                          zIndex: 999,
                        },
                        width: "600px",
                        maxBodyHeight: "300px",
                        overflowY: "inherit",
                        overflowX: "inherit",
                        actionsColumnIndex: -1,
                        addRowPosition: "first",
                      }}
                    />
                  </div>
                </div>
              );
            })
          : ""}

        <div className="form-group col-md-12">
          {/* {data?.length > 0 && ( */}
          <div className="pull-right">
            <button
              hidden={
                Status != "pending"  ? true: false
              }
              style={{
                height: "30px",
                paddingTop: "5px",
                width: "150px",
                borderRadius: "6px",
                fontWeight: "bolder",
                fontSize: "12px",
              }}
              className="btn btn-primary"
              onClick={postSaveFn}
            >
              fd BOM Review
            </button>
          </div>
          {/* )} */}
        </div>
      </div>
    </>
  );
}
export default HoSampleBomHistEdit;
