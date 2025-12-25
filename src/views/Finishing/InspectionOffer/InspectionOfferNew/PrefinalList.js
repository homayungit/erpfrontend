import React, { useContext, useState, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import Select from "react-select";
import { useHistory } from "react-router";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import Grid from "@material-ui/core/Grid";
import instance from "src/axios/axiosHeader";
import DataTable from "react-data-table-component";
import tableIcons from "src/views/table_mui/TableMui";
import { makeStyles, useTheme } from "@material-ui/core/styles";
import ReportBaseURL from "src/axios/ReportUrl";

function PrefinalList(props) {
  const {
    data,
    countPerPage,
    setPage,
    page,
    setSearchStatus,
    inspectionStatusOption,
    setSelectedInspectionStatus,
    selectedInspectionStatus,
    globalValue,
    inspectionOfferDate,
    selectedUser,
    getGridListForSearch,
  } = props;
  setSearchStatus("Yes");
  const [isSubmitDisabled, setIsSubmitDisabled] = useState(false);
  console.log(props);
  debugger;

  const history = useHistory();
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "black",
    backgroundColor: "white",
  };

  const useStyles = makeStyles((theme) => ({
    root: {
      backgroundColor: theme.palette.background.paper,
      width: "1080",
    },
  }));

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

  const pageReload = () => {
    window.location.reload(false);
  };

  const getOptionsBasedOnStatus = (status) => {
    debugger;
    switch (status) {
      case 1:
        return [{ label: "Final", value: "Final" }];
      case 2:
        return [{ label: "Recheck", value: "Recheck" }];
      // case 0:
      //   return [{ label: "Offer Cancle", value: "Offer Cancle" }];
      default:
        return [{ label: "Offer Cancel", value: "Offer Cancel" }];
    }
  };

  var columns = [
    {
      name: "pack list no",
      selector: "packinglistmstid",
      wrap: true,
    },
    {
      name: "offer Date",
      selector: "packingListDate",
      wrap: true,
    },
    {
      name: "gp qc",
      selector: "fullname",
      wrap: true,
    },
    // {
    //   name: "factory",
    //   selector: "factoryAddress",
    //   wrap: true,
    // },
    {
      name: "buyer",
      selector: "buyerName",
      wrap: true,
    },
    {
      name: "season",
      selector: "season",
      wrap: true,
    },
    {
      name: "style",
      selector: "style",
      wrap: true,
    },
    {
      name: "po",
      selector: "po",
      wrap: true,
    },
    {
      name: "prefinal cnt",
      selector: "prefinlacartonqty",
      wrap: true,
    },
    {
      name: "prefinal pcs",
      selector: "prefinlapcsqty",
      wrap: true,
    },
    {
      name: "final ctn",
      selector: "cartonQty",
      wrap: true,
    },
    {
      name: "final pcs",
      selector: "pcsQty",
      wrap: true,
    },
    {
      name: "Status",
      selector: "inspectionstatus",
      wrap: true,
      selector: (row) => (
        <div>
          {parseInt(row.inspectionstatus) == 1
            ? "Pass"
            : parseInt(row.inspectionstatus) == 2
            ? "Fail"
            : "Pending"}
        </div>
      ),
    },
    {
      name: "INSPECTION STATUS",
      selector: "InspectionOfferStatus",
      width: "10%",
      cell: (props) => {
        const filteredOptions = getOptionsBasedOnStatus(
          parseInt(props.inspectionstatus)
        );

        return (
          <div style={{ width: 120 }}>
            <Select
              classNamePrefix="select"
              styles={{
                menu: (provided) => ({
                  ...provided,
                  zIndex: 9999,
                  // width: 400,
                }),
              }}
              // options={inspectionStatusOption ? inspectionStatusOption : []}
              options={filteredOptions}
              onChange={(val) => {
                setSelectedInspectionStatus({
                  label: val.label,
                  value: val.value,
                });
                props.InspectionOfferStatus = val.label;
              }}
              value={{
                label: props.InspectionOfferStatus,
                value: selectedInspectionStatus.value,
              }}
            />
          </div>
        );
      },
    },
    {
      name: "ACTION",
      right: true,
      width: "9%",
      selector: (row) => (
        <ul className="list-inline m-0">
          <li className="list-inline-item">
            {row.InspectionOfferStatus && (
              <button
                style={{ borderRadius: "4px" }}
                className="btn btn-primary p-2"
                onClick={(e) => {
                  setIsSubmitDisabled(true);
                  postAllData(row);
                }}
                disabled={isSubmitDisabled}
              >
                {" "}
                <i className="fa fa-floppy-o "></i>
                Submit
              </button>
            )}
            {/* <button
              style={{ borderRadius: "4px" }}
              className="btn btn-warning rounded-2 p-2 text-dark"
              onClick={() => PackingListReport(row.packinglistmstid)}
              type="button"
            >
              offer Report
            </button> */}
          </li>
        </ul>
      ),
    },
  ];

  const PackingListReport = (packingMasterId) => {
    var Token = localStorage.getItem("token");
    var src = ReportBaseURL + "Finishing/PackingList/PackingList.aspx?";
    src = src + "tkcnfrce=" + Token + "&PackingListId=" + packingMasterId;

    var iframe =
      '<iframe id="reportFrame" width="100%" height="800px" scrolling="no" frameborder="0" src="' +
      src +
      '" allowfullscreen></iframe>';
    window.open(src, "_blank");
    window.focus();
  };

  const postAllData = (row) => {
    debugger;

    const masterData = {};
    if (
      row.InspectionOfferStatus == "Final"
        ? selectedUser.value
        : row.InspectionOfferStatus
    ) {
      masterData.id = row.id;
      masterData.packinglistmstid = 0;
      masterData.buyerid = 0;
      masterData.seasonid = null;
      masterData.styleid = null;
      masterData.po = null;
      masterData.inspectionstatus = row.InspectionOfferStatus;
      masterData.inspectioncartonqty = row.cartonQty;
      masterData.inspectionpcsqty = row.pcsQty;
      masterData.offerdate = inspectionOfferDate;
      masterData.gpqc = selectedUser.value ? selectedUser.value : 0;

      masterData.active = 1;
      masterData.ssogno = 0;
      masterData.comments = "";
      const master = { ...masterData, ...globalValue };

      instance
        .post("Inspection/CreateUpdateMasterNew", JSON.stringify(master))

        .then((res) => {
          var masterId = res.data.res;

          if (masterId) {
            toast.success(`Submit Completed`);
            setTimeout(function () {
              // pageReload();
              getGridListForSearch();
              setIsSubmitDisabled(false);
            }, 1500);
          } else {
            toast.success(`Error......`);
            setIsSubmitDisabled(false);
          }
        });
    } else {
      toast.error(`Please Enter All Required Fields!!!`);
      setIsSubmitDisabled(false);
    }
  };

  return (
    <>
      <ToastLoad />
      <Grid container spacing={1}>
        <Grid item xs={12}>
          <DataTable
            style={{
              overflow: "auto",
              // maxHeight: "450px",
              minHeight: "450px",
            }}
            title=""
            columns={columns}
            data={data.items}
            icons={tableIcons}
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
    </>
  );
}
export default PrefinalList;
