import React, { useState, useEffect, useContext } from "react";
import { Controller, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useHistory, useParams } from "react-router";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import Select from "react-select";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import * as Yup from "yup";
import moment from "moment";
import MaterialTable from "material-table";
import Grid from "@material-ui/core/Grid";
import tableIcons from "src/views/table_mui/TableMui";
import DataTable from "react-data-table-component";
import Autocomplete from "@material-ui/lab/Autocomplete";
import { MTableCell } from "material-table";
import { TextField } from "@material-ui/core";
import { Modal, Container, Row, Col } from "react-bootstrap";
import { Table, Button, Upload } from "antd";
import { confirmAlert } from "react-confirm-alert";
import { CommonBaseURL } from "src/axios/CommonURL";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";
import $ from "jquery";
import { ExcelRenderer } from "react-excel-renderer";
import "./CuttingConsumption.css";

function CuttingConsumptionCreate() {
  const history = useHistory();

  const globalValue = useContext(GlobalValue);
  const { Id } = useParams();

  const schema = Yup.object().shape({
    id: Yup.string(),
  });
  const { register, control, handleSubmit, errors, reset, getValues } = useForm(
    {
      mode: "onTouched",
      resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
    }
  );
  const defaultImageSrc = "/img/Blank.jpg";
  const initValue = {
    id: 0,
    styleId: 0,
    styleName: "",
    frontImageName: "",
    frontImageSrc: defaultImageSrc,
    frontImageFile: null,
    backImageName: "",
    backImageSrc: defaultImageSrc,
    backImageFile: null,
  };
  const [data, setData] = useState([]);
  const [sizeRatioVersion, setSizeRatioVersion] = useState([]);
  const [sizeRatioVersionNew, setSizeRatioVersionNew] = useState([]);
  const [sizeRatioVersionNewShow, setSizeRatioVersionNewShow] = useState(false);
  const [showUpdateButton, setShowUpdateButton] = useState(false);
  const [itemMasterId, setItemMasterId] = useState(0);
  const [detailsFilters, setDetailsFilters] = useState([]);
  const [isSubmitDisable, setIsSubmitDisable] = useState(false);
  
  // State for managing checkbox selections in Selected Items Summary
  const [selectedPOs, setSelectedPOs] = useState(new Set());
  const [selectedColors, setSelectedColors] = useState(new Set());
  
  // Floor dropdown state (new - first in cascade)
  const [floorOption, setFloorOption] = useState([]);
  const [selectedFloor, setSelectedFloor] = useState({
    label: "",
    value: "",
  });
  
  // Date range filters
  const [fromDate, setFromDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0]; // Current date in YYYY-MM-DD format
  });
  const [toDate, setToDate] = useState(() => {
    const today = new Date();
    const next7Days = new Date(today.getTime() + (7 * 24 * 60 * 60 * 1000));
    return next7Days.toISOString().split('T')[0]; // 7 days from current date
  });
  
  const [buyerOption, setBuyerOption] = useState([]);
  const [selectedBuyer, setSelectedBuyer] = useState({
    label: "",
    value: "",
  });
  const [seasonOption, setSeasonOption] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState([]);
  const [selectedStyleList, setSelectedStyleList] = useState(null);

  const [buyDateOption, setBuyDateOption] = useState([]);
  const [selectedBuyDate, setSelectedBuyDate] = useState({
    label: "",
    value: "",
  });

  const [gmtColorOption, setGmtColorOption] = useState([]);
  const [selectedGmtColor, setSelectedGmtColor] = useState({
    label: "",
    value: "",
  });

  // PO selection removed (always using "All Po"); previously: poOption, selectedPo

  const [sizeRatioOption, setSizeRatioOption] = useState([]);

  const [sizeOption, setSizeOption] = useState([]);
  const [detailsModal, setDetailsModal] = useState(false);
  const [detailsData, setDetailsData] = useState([]);
  const [showSizeRatio, setShowSizeRatio] = useState(true);
  const [planJobData, setPlanJobData] = useState({});
  const [planJobPage, setPlanJobPage] = useState(1);
  const [selectedPlanJobRows, setSelectedPlanJobRows] = useState([]);
  const [showJobDetailsModal, setShowJobDetailsModal] = useState(false);
  const [currentJobDetails, setCurrentJobDetails] = useState([]);
  const [currentJobInfo, setCurrentJobInfo] = useState(null); // Store current job info for modal
  const [selectedJobDetails, setSelectedJobDetails] = useState([]);
  const [selectedItemsList, setSelectedItemsList] = useState([]);
  const [loadingJobDetails, setLoadingJobDetails] = useState(false);
  const [showPlanningJobModal, setShowPlanningJobModal] = useState(false);
  const planJobCountPerPage = 10;

  // Column filters for Planning Job List
  const [columnFilters, setColumnFilters] = useState({
    lineName: '',
    styleName: '',
    color: '',
    jobtitle: '',
    buyer: '',
    season: '',
    operationid: '',
    smv: '',
    orderQty: '',
    addqtypctg: '',
    jobqty: '',
    balanceQty: '',
    pcd: '',
    prodenddate: '',
    pph: '',
    isplanned: '',
    noofmachine: ''
  });
  const [filteredJobData, setFilteredJobData] = useState({});

  // Column filters for Job Details Modal
  const [jobDetailsColumnFilters, setJobDetailsColumnFilters] = useState({
    po: '',
    Style: '',
    color: '',
    sizeName: '',
    qty: '',
    AddQtyPctg: '',
    extqty: '',
    planned: ''
  });
  const [filteredJobDetailsData, setFilteredJobDetailsData] = useState([]);
  


  // Item Details section states
  const [itemDetailsData, setItemDetailsData] = useState([]);
  const [itemFilters, setItemFilters] = useState({});

  // Ratio Sections states - Multiple ratio sections support
  const [ratioSections, setRatioSections] = useState([]);

  const filterInputStyle = {
    width: "100%",
    height: "26px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    fontSize: "11px",
    padding: "3px 6px",
    margin: "0px",
    boxSizing: "border-box",
    outline: "none",
    backgroundColor: "#fff",
  };

  const components = {
    body: {},
  };

  useEffect(() => {
    loadFloor();
    resetForm();
  }, []);

  useEffect(() => {
    if (planJobData.items && planJobData.items.length > 0) {
      const loadWithLoader = async () => {
        setLoadingJobDetails(true);
        try {
          await loadPlanJobList();
        } catch (error) {
          console.error("Pagination error:", error);
          toast.error("Error loading page data");
        } finally {
          setLoadingJobDetails(false);
        }
      };
      loadWithLoader();
    }
  }, [planJobPage]);

  // Update filtered data when planJobData changes
  useEffect(() => {
    setFilteredJobData(planJobData);
    // Clear filters when new data loads
    if (planJobData.items && planJobData.items.length > 0) {
      setColumnFilters({
        lineName: '',
        styleName: '',
        color: '',
        jobtitle: '',
        buyer: '',
        season: '',
        operationid: '',
        smv: '',
        orderQty: '',
        addqtypctg: '',
        jobqty: '',
        balanceQty: '',
        pcd: '',
        prodenddate: '',
        pph: '',
        isplanned: '',
        noofmachine: ''
      });
    }
  }, [planJobData]);

  // Update filtered job details data when currentJobDetails changes
  useEffect(() => {
    setFilteredJobDetailsData(currentJobDetails);
    // Clear filters when new job details load
    if (currentJobDetails && currentJobDetails.length > 0) {
      setJobDetailsColumnFilters({
        po: '',
        Style: '',
        color: '',
        sizeName: '',
        qty: '',
        AddQtyPctg: '',
        extqty: '',
        planned: ''
      });
    }
  }, [currentJobDetails]);

  /**
   * USEEFFECT: Initialize PO and Color checkbox states when items are added/removed
   * Purpose: Resets checkbox selections to provide clean state for user interaction
   * Trigger: Runs whenever selectedItemsList changes (items added/removed)
   * Business Logic:
   *   - Always starts with unchecked checkboxes (empty Sets)
   *   - User manually selects which POs and Colors to display
   *   - Prevents overwhelming display of all data at once
   * User Workflow: Add Items → Checkboxes appear (unchecked) → User selects → Items load
   */
  useEffect(() => {
    if (selectedItemsList && selectedItemsList.length > 0) {
      // Initialize with empty sets (unchecked checkboxes)
      // User will manually check them as needed
      setSelectedPOs(new Set());
      setSelectedColors(new Set());
    } else {
      // Clear selections when no items
      setSelectedPOs(new Set());
      setSelectedColors(new Set());
    }
  }, [selectedItemsList]);

  // Auto-load items when colors are selected
  useEffect(() => {
    if (selectedColors.size > 0 && selectedItemsList.length > 0) {
      console.log("Color selection changed, auto-loading items...");
      loadItemDetailsForConsumption();
    } else if (selectedColors.size === 0) {
      console.log("No colors selected, clearing items");
      setItemDetailsData([]);
    }
  }, [selectedColors]);

  /**
   * NAVIGATION: Navigate back to the previous page and reset form state
   * Purpose: Provides a clean way to exit the current form and return to the list view
   * Side Effects: Clears all form data and navigates using browser history
   */
  const backToList = () => {
    history.goBack();
    reset();
  };

  /**
   * DROPDOWN LOADER: Load available floors for cutting consumption
   * Purpose: Fetches floor data from API and populates the floor dropdown
   * API Endpoint: Common/GetDropDownFloorConsumption
   * Side Effects: Updates floorOption state with available floors
   * Note: This is the first dropdown in the cascade (Floor → Buyer → Season → Style)
   */
  const loadFloor = () => {
    instance.post(`Common/GetDropDownFloorConsumption`).then((res) => {
      setFloorOption(res.data.res);
    });
  };

  // Load Buyer based on Floor selection
  const loadBuyer = (floorId) => {
    if (floorId) {
      instance
        .post(`Common/get_buyer_by_floorid_for_cutting_consumption/${encodeURIComponent(floorId)}`)
        .then((res) => {
          setBuyerOption(res.data.res);
        });
    }
  };

  const updateSizeRatio = async () => {
    let conditionCheck = sizeRatioVersion.some(
      (item) => parseInt(item.ratio) > 0 && item.sizeqty == 0
    )
      ? 1
      : 0;

    console.log(conditionCheck);

    if (conditionCheck == 0) {
      var masterData = {};
      masterData.id = 0;
      masterData.detailsData = sizeRatioVersion;
      const master = { ...masterData, ...globalValue };

      await instance
        .post(
          "cuttingConsumption/CuttingConsumption_SizeRatioUpdate",
          JSON.stringify(master)
        )
        .then((res) => {
          if (res.data.res == "Success") {
            setSizeRatioVersionNewShow(true);

            setSizeRatioVersionNew([]);
            setShowSizeRatio(true);
            toast.success("Success");
            setTimeout(function () {
              //  backToList();
            }, 1200);
          } else {
            toast.error(`Data not saved!!!`);
            setIsSubmitDisable(false);
          }
        });
    } else {
      toast.error("Taken Qty cannot be 0 while Ratio is greater than 0");
    }
  };

  // Load Season based on Floor and Buyer selection
  const loadSeason = (floorId, buyerId) => {
    if (floorId && buyerId) {
      return instance
        .post(
          `Common/get_season_by_floorid_and_buyerid_for_cutting_consumption/${encodeURIComponent(
            floorId
          )}/${encodeURIComponent(buyerId)}`
        )
        .then((res) => {
          setSeasonOption(res.data.res);
        });
    }
  };

  // Load Style based on Floor, Buyer, and Season selection
  const loadStyle = (floorId, buyerId, seasonId) => {
    if (floorId && buyerId && seasonId) {
      return instance
        .post(
          `Common/get_style_by_floor_and_buyer_season_for_cutting_consumption/${encodeURIComponent(
            floorId
          )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(seasonId)}`
        )
        .then((res) => {
          setStyleOption(res.data.res);
        });
    }
  };

  // Load BuyDate based on Floor, Buyer, Season, and Style selection
  const loadBuyDate = (floorId, buyerId, seasonId, styleId) => {
    if (floorId && buyerId && seasonId && styleId) {
      return instance
        .post(
          `Common/get_BuyDate_by_floor_and_buyer_season_style_for_cutting_consumption/${encodeURIComponent(
            floorId
          )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
            seasonId
          )}/${encodeURIComponent(styleId)}`
        )
        .then((res) => {
          setBuyDateOption(res.data.res);
        });
    }
  };

  const loadColor = (floorId, buyerId, seasonId, styleId) => {
    setSelectedGmtColor({ label: "", value: "" });

    if (!floorId || !buyerId || !seasonId || !styleId) {
      return;
    }

    return instance
      .post(
        `Common/get_Color_by_floor_and_buyer_season_style_for_cutting_consumption/${encodeURIComponent(
          floorId
        )}/${encodeURIComponent(buyerId)}/${encodeURIComponent(
          seasonId
        )}/${encodeURIComponent(styleId)}`
      )
      .then((res) => {
        const color = res.data.res;
        if (color) {
          setGmtColorOption(color);
        }
      });
  };

  // loadPo removed (PO fixed as "All Po")

  const postSizeRatio = async () => {
    var DetailArray = [];

    sizeRatioVersionNew.forEach((data) => {
      DetailArray.push({
        id: data.id || 0,

        size: data.size,
        quantity: data.qty,
        sizeqty: data.sizeqty,
        ratio: data.ratio,
        active: 1,
        comments: data.comments,
        userid: globalValue.userid,
      });
    });

    var buyer = data[0].BuyerId;
    var season = data[0].SeasonId;
    var styleid = data[0].StyleId;
    var style = data[0].Style;
    var buydate = data[0].Buydate;
    var color = data[0].color;
    var po = data[0].Po;

    if (
      (buyer == 1 || buyer == 64) &&
      !season &&
      !style &&
      !buydate &&
      !color &&
      !po
    ) {
      toast.error("Please select a buydate");
      return;
    }

    var totalQty = sizeRatioVersionNew.reduce(
      (sum, it) => sum + (Number(it.sizeqty) || 0),
      0
    );
    var markerconsttl = parseFloat(
      sizeRatioVersionNew.reduce(
        (sum, it) => sum + (Number(it.sizeqty) || 0),
        0
      ) *
        (sizeRatioVersionNew[0]?.ratiototal > 0
          ? parseFloat(
              (sizeRatioVersionNew[0]?.markerlengthyds +
                sizeRatioVersionNew[0]?.markerlengthinch / 36) /
                sizeRatioVersionNew[0]?.ratiototal
            ).toFixed(6)
          : 0)
    ).toFixed(5);

    var markerconspcs = parseFloat(
      (sizeRatioVersionNew[0]?.markerlengthyds +
        sizeRatioVersionNew[0]?.markerlengthinch / 36) /
        sizeRatioVersionNew[0]?.ratiototal
    ).toFixed(6);

    if (
      parseInt(totalQty) > 0 &&
      parseInt(sizeRatioVersionNew[0]?.ratiototal) > 0 &&
      parseInt(sizeRatioVersionNew[0]?.layqty) > 0
    ) {
      var masterData = {};
      masterData.id = 0;
      masterData.consumptionitemmasterid =
        sizeRatioVersionNew[0]?.consumptionitemmasterid;
      masterData.version = sizeRatioVersionNew[0]?.version;
      masterData.markerno = sizeRatioVersionNew[0]?.markerno;
      masterData.layqty = sizeRatioVersionNew[0]?.layqty;
      masterData.numberofparts = sizeRatioVersionNew[0]?.numberofparts;
      masterData.markerconspcs = markerconspcs;
      masterData.fabricwidth = sizeRatioVersionNew[0]?.fabricwidth;
      masterData.cuttingwidth = sizeRatioVersionNew[0]?.cuttingwidth;
      masterData.shrinkagewashper = sizeRatioVersionNew[0]?.shrinkagewashper;
      masterData.shrinkagesteamper = sizeRatioVersionNew[0]?.shrinkagesteamper;
      masterData.markerconsttl = markerconsttl;
      masterData.markerlengthyds = sizeRatioVersionNew[0]?.markerlengthyds;
      masterData.markerlengthinch = sizeRatioVersionNew[0]?.markerlengthinch;
      masterData.markereffiper = sizeRatioVersionNew[0]?.markereffiper;
      masterData.ratiototal = sizeRatioVersionNew[0]?.ratiototal;
      masterData.comments = sizeRatioVersionNew[0]?.comments;
      masterData.totalqtypcs = totalQty;

      masterData.detailsData = DetailArray;
      masterData.active = 1;
      masterData.isCheck = 1;
      const master = { ...masterData, ...globalValue };

      await instance
        .post(
          "cuttingConsumption/CuttingConsumption_SizeRatioInsert",
          JSON.stringify(master)
        )
        .then((res) => {
          if (res.data.res == "Success") {
            setSizeRatioVersionNewShow(true);

            setSizeRatioVersionNew([]);
            setShowSizeRatio(true);
            toast.success("Success");
            setTimeout(function () {
              //  backToList();
            }, 1200);
          } else {
            toast.error(`Data not saved!!!`);
            setIsSubmitDisable(false);
          }
        });
    } else {
      toast.error("Please Complete all the required fields.");
    }
  };

  const updateSizeRatioMaster = async (data, consumption, itemmasterid) => {

    if (data.length > 0 && consumption && itemmasterid) {
      var masterData = {};
      masterData.id = 0;
      masterData.consumptionitemmasterid = itemmasterid;
      masterData.consumption = parseFloat(consumption || 0);
      masterData.detailsData = data;
      masterData.active = 1;
      masterData.isCheck = 1;
      const master = { ...masterData, ...globalValue };

      await instance
        .post(
          "cuttingConsumption/CuttingConsumption_SizeRatioMasterInsert",
          JSON.stringify(master)
        )
        .then((res) => {
          if (res.data.res == "Success") {
          } else {
          }
        });
    } else {
      toast.error("Please Complete all the required fields.");
    }
  };

  const loadSizeRatioNew = (itemmasterid) => {
    if (itemmasterid) {
      instance
        .post(`cuttingConsumption/get_size_rato_data_new/${itemmasterid}`)
        .then((res) => {
          var ratio = JSON.parse(res.data.res);
          if (ratio) {
            setSizeRatioVersionNew(ratio);
          } else {
            setSizeRatioVersionNew([]);
          }
        });
    }
  };

  const deleteDetailsData = (deletedData) => {
    var masterData = {};
    masterData.detailsData = deletedData;
    masterData.active = 1;
    masterData.isCheck = 0;
    masterData.userid = globalValue.userid;
    const master = { ...masterData, ...globalValue };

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
                if (deletedData.length > 0) {
                  instance
                    .post(
                      "cuttingConsumption/CuttingConsumption_SizeRatioInsert",
                      JSON.stringify(master)
                    )
                    .then((res) => {
                      if (res.data.res == "Success") {
                        toast.success("Success");
                        setTimeout(function () {}, 1200);
                      } else {
                        toast.error(`Data not saved!!!`);
                        setIsSubmitDisable(false);
                      }
                    });
                } else {
                  toast.error("Data cannot delete");
                }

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

  const loadSize = () => {
    const buyer = selectedBuyer.value;
    const season = selectedSeason.value;
    const style = selectedStyle.value;
    const buydate = selectedBuyDate.label;
    const color = selectedGmtColor.label;
    const po = "All Po";

    if ((buyer == 1 || buyer == 64) && !buydate) {
      toast.error("Please select a buydate");
      return;
    }
    if (buyer && season && style && color) {
      return instance
        .post(
          `cuttingConsumption/get_order_qty_with_size/${encodeURIComponent(
            buyer
          )}/${encodeURIComponent(season)}/${encodeURIComponent(
            style
          )}/${encodeURIComponent(buydate || "0")}/${encodeURIComponent(
            color
          )}/${encodeURIComponent(po)}`
        )
        .then((res) => {
          const sizelist = JSON.parse(res.data.res);
          const sizeRatio = JSON.parse(res.data.res);
          if (sizelist) {
            setSizeOption(sizelist);
            setSizeRatioOption(sizeRatio);
          }
        });
    } else {
      // toast.error("Please Select All the required fields");
    }
  };

  const loadItemList = () => {
    const buyer = selectedBuyer.value;
    const season = selectedSeason.value;
    const style = selectedStyle.label;
    const buydate = selectedBuyDate.label;
    const color = selectedGmtColor.label;
    const po = "All Po";

    // Since Buyer/Season/Style/Color fields are commented out, skip their validation
    // Only validate Floor (which is required and active)
    if (!selectedFloor.value) {
      toast.error("Please select a Floor");
      return;
    }

    if ((buyer == 1 || buyer == 64) && !buydate) {
      toast.error("Please select a buydate");
      return;
    }
    
    // Since the commented fields won't have values, we can still call the API
    // The API will handle empty/default values properly
    return instance
      .post(
        `cuttingConsumption/get_item_list_by_buyer_season_style/${encodeURIComponent(
          buyer || 0
        )}/${encodeURIComponent(season || 0)}/${encodeURIComponent(
          style || "All"
        )}/${encodeURIComponent(buydate || "0")}/${encodeURIComponent(
          color || "All"
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => {
        const itemlist = JSON.parse(res.data.res);
        if (itemlist) {
          setData(itemlist);
          setShowSizeRatio(true);
          downloadFiles(style || "All");
        }
      })
      .catch((err) => {
        console.error("Error loading item list:", err);
        toast.error("Error loading item list");
      });
  };

  const loadPlanJobList = async () => {
    const data = {
      skip: (planJobPage - 1) * planJobCountPerPage,
      take: planJobCountPerPage,
    };

    const param1 = selectedFloor.value || 0;
    const param2 = fromDate || "";
    const param3 = toDate || "";
    const param4 = globalValue.userid;

    await instance
      .post(
        `CuttingConsumption/pp_job_Grid_For_Cutting_Consumption/?param1=${param1}&param2=${param2}&param3=${param3}&param4=${param4}`,
        data
      )
      .then((res) => {
        setPlanJobData(res.data.res);
      })
      .catch((err) => {
        setPlanJobData({});
      });
  };

  const loadJobDetails = async (jobId, jobInfo) => {
    setLoadingJobDetails(true);
    // Store job info immediately when function is called
    setCurrentJobInfo(jobInfo);

    try {
      const res = await instance.post(
        `cuttingConsumption/get_job_by_id/${encodeURIComponent(jobId)}`
      );
      const result = JSON.parse(res.data.res);
      console.log("Job details response:", result);
      console.log("Selected color:", selectedGmtColor);

      // Filter to get only PO details (records with jobdetailid > 0)
      let poDetails = result.filter(
        (item) => item.jobdetailid && item.jobdetailid > 0
      );

      console.log("PO details before color filter:", poDetails);

      // Don't filter by color - show all PO details for the job
      // The color filter is already applied at the Planning Job List level
      // Users select the job based on their color selection, so all POs should be shown

      if (poDetails && poDetails.length > 0) {
        console.log("Opening modal with PO details:", poDetails.length);
        setCurrentJobDetails(poDetails);
        setShowJobDetailsModal(true);
      } else {
        toast.warning("No PO details found for this job");
        setCurrentJobDetails([]);
        setCurrentJobInfo(null);
      }
    } catch (err) {
      console.log(err);
      toast.error("Failed to load job details");
      setCurrentJobDetails([]);
      setCurrentJobInfo(null);
    } finally {
      setLoadingJobDetails(false);
    }
  };

  const handleJobCheckboxChange = ({ selectedRows }) => {
    console.log("Selected rows:", selectedRows);
    console.log("Current selectedPlanJobRows state:", selectedPlanJobRows);
    
    if (selectedRows && selectedRows.length > 0) {
      // Validate that all selected jobs belong to the same style
      const styles = [...new Set(selectedRows.map(row => row.styleName))];
      
      if (styles.length > 1) {
        // Multiple styles selected - show error and revert to previous selection
        toast.error("You cannot choose multiple jobs from multiple styles");
        return; // Don't update the selection
      }

      console.log("Valid selection - all jobs from same style:", styles[0]);
      
      // Find which job was just selected (newly added to selection)
      const previousIds = selectedPlanJobRows.map(row => row.id);
      const currentIds = selectedRows.map(row => row.id);
      const newlySelectedId = currentIds.find(id => !previousIds.includes(id));
      
      // Update state with all selected rows
      setSelectedPlanJobRows(selectedRows);
      
      // Open modal for the newly selected job (if any)
      if (newlySelectedId) {
        const newlySelectedJob = selectedRows.find(row => row.id === newlySelectedId);
        
        if (newlySelectedJob) {
          // Create job info object to pass directly
          const jobInfo = {
            id: newlySelectedJob.id,
            jobtitle: newlySelectedJob.jobtitle,
            buyer: newlySelectedJob.buyer,
            style: newlySelectedJob.styleName,
          };

          console.log("Opening modal for newly selected job:", jobInfo);
          
          // Load job details for the newly selected job
          loadJobDetails(newlySelectedJob.id, jobInfo);
        }
      }
      
      console.log(`Total jobs selected from same style: ${selectedRows.length} jobs`);
    } else {
      console.log("No rows selected - clearing state");
      setSelectedPlanJobRows([]);
    }
  };

  // Handle column filter changes
  const handleColumnFilterChange = (columnKey, value) => {
    const newFilters = { ...columnFilters, [columnKey]: value };
    setColumnFilters(newFilters);
    
    // Apply filters to the data
    if (planJobData.items) {
      const filtered = planJobData.items.filter(item => {
        return Object.keys(newFilters).every(key => {
          const filterValue = newFilters[key].toLowerCase();
          if (!filterValue) return true;
          
          const itemValue = item[key];
          if (itemValue === null || itemValue === undefined) return false;
          
          // Handle special cases
          if (key === 'isplanned') {
            const plannedText = itemValue === 1 ? 'planned' : 'not planned';
            return plannedText.includes(filterValue);
          }
          
          return itemValue.toString().toLowerCase().includes(filterValue);
        });
      });
      
      setFilteredJobData({
        ...planJobData,
        items: filtered,
        totalCount: filtered.length
      });
    }
  };

  // Clear all column filters
  const clearColumnFilters = () => {
    setColumnFilters({
      lineName: '',
      styleName: '',
      color: '',
      jobtitle: '',
      buyer: '',
      season: '',
      operationid: '',
      smv: '',
      orderQty: '',
      addqtypctg: '',
      jobqty: '',
      balanceQty: '',
      pcd: '',
      prodenddate: '',
      pph: '',
      isplanned: '',
      noofmachine: ''
    });
    setFilteredJobData(planJobData);
  };

  // Handle Job Details Modal column filter changes
  const handleJobDetailsColumnFilterChange = (columnKey, value) => {
    const newFilters = { ...jobDetailsColumnFilters, [columnKey]: value };
    setJobDetailsColumnFilters(newFilters);
    
    // Apply filters to the job details data
    if (currentJobDetails && currentJobDetails.length > 0) {
      const filtered = currentJobDetails.filter(item => {
        return Object.keys(newFilters).every(key => {
          const filterValue = newFilters[key].toLowerCase();
          if (!filterValue) return true;
          
          const itemValue = item[key];
          if (itemValue === null || itemValue === undefined) return false;
          
          return itemValue.toString().toLowerCase().includes(filterValue);
        });
      });
      
      setFilteredJobDetailsData(filtered);
    }
  };

  // Clear all Job Details Modal column filters
  const clearJobDetailsColumnFilters = () => {
    setJobDetailsColumnFilters({
      po: '',
      Style: '',
      color: '',
      sizeName: '',
      qty: '',
      AddQtyPctg: '',
      extqty: '',
      planned: ''
    });
    setFilteredJobDetailsData(currentJobDetails);
  };

  const handleAddSelectedItems = () => {
    if (selectedJobDetails.length > 0) {
      // Use the stored job info from when modal was opened
      if (!currentJobInfo) {
        toast.error("Job information not found");
        return;
      }

      const newItems = selectedJobDetails.map((item) => ({
        ...item,
        jobId: currentJobInfo.id,
        jobTitle: currentJobInfo.jobtitle,
        uniqueId: `${currentJobInfo.id}_${
          item.jobdetailid
        }_${Date.now()}_${Math.random()}`, // Add unique identifier
      }));
      setSelectedItemsList([...selectedItemsList, ...newItems]);
      setSelectedJobDetails([]);
      setShowJobDetailsModal(false);
      setSelectedPlanJobRows([]);
      setCurrentJobInfo(null); // Clear stored job info
      toast.success(
        `Added ${newItems.length} item(s) from ${currentJobInfo.jobtitle}`
      );
      // Automatically load Item Details after adding items
      loadItemDetailsForConsumption();
    } else {
      toast.error("Please select at least one item");
    }
  };

  const handleCloseModal = () => {
    setShowJobDetailsModal(false);
    setSelectedJobDetails([]);
    // Keep selectedPlanJobRows so checkboxes stay checked for multiple selections
    setCurrentJobInfo(null); // Clear stored job info
  };

  /**
   * ITEM DETAILS LOADER: Load cutting consumption item details based on selected criteria
   * Purpose: Fetches detailed item information for cutting consumption calculation
   * Prerequisites:
   *   - selectedItemsList must contain job items
   *   - selectedColors must have at least one color selected
   *   - selectedFloor must be selected
   * API Parameters Extracted From:
   *   - buyer/season/style/buydate: From first selected job item
   *   - color: From selected color checkboxes (first color or "All")
   *   - po: From selected PO checkboxes (first PO or "All Po")
   * Side Effects:
   *   - Updates itemDetailsData state with consumption items
   *   - Shows loading toast notification
   *   - Auto-scrolls to item details section on success
   *   - Displays success/error messages to user
   * Business Logic: Provides items needed for cutting consumption with proper context
   */
  const loadItemDetailsForConsumption = () => {
    console.log("=== loadItemDetailsForConsumption called ===");
    
    // Check if we have selected items to get context from
    if (!selectedItemsList || selectedItemsList.length === 0) {
      console.log("No selected items list");
      toast.error("Please select items first");
      return;
    }

    // Check if we have valid color selections
    if (selectedColors.size === 0) {
      console.log("No color selections, skipping item load");
      return;
    }

    console.log("Selected items count:", selectedItemsList.length);
    console.log("Selected colors:", [...selectedColors]);
    console.log("Selected POs:", [...selectedPOs]);

    // Get context from the selected job rows/items
    const firstItem = selectedItemsList[0];
    
    // Extract parameters directly from selected job rows
    const buyer = firstItem.buyerId || firstItem.BuyerId || 0;
    const season = firstItem.seasonId || firstItem.SeasonId || 0;  
    const style = firstItem.Style || firstItem.styleName || "All";
    const buydate = firstItem.Buydate || firstItem.buyDate || "0";
    
    // Get unique colors and POs from selected items (filtered by checkbox selections)
    const filteredItems = selectedItemsList.filter(item => 
      selectedPOs.has(item.po) && selectedColors.has(item.color)
    );
    
    // Use the colors and POs from filtered selected items
    const uniqueColors = [...new Set(filteredItems.map(item => item.color))];
    const uniquePOs = [...new Set(filteredItems.map(item => item.po))];
    
    // Use first color from filtered items or "All" if multiple/none
    const color = uniqueColors.length === 1 ? uniqueColors[0] : "All";
    // Use first PO from filtered items or "All Po" if multiple/none 
    const po = uniquePOs.length === 1 ? uniquePOs[0] : "All Po";

    // Validate required floor selection
    if (!selectedFloor.value) {
      toast.error("Please select a Floor");
      return;
    }

    console.log("=== API Parameters ===");
    console.log("buyer:", buyer);
    console.log("season:", season);  
    console.log("style:", style);
    console.log("buydate:", buydate);
    console.log("color:", color);
    console.log("po:", po);
    console.log("selectedFloor:", selectedFloor.value);

    // Show loading state
    toast.info("Loading items...");

    // Call API to get item details
    return instance
      .post(
        `cuttingConsumption/get_item_list_by_buyer_season_style/${encodeURIComponent(
          buyer
        )}/${encodeURIComponent(season)}/${encodeURIComponent(
          style
        )}/${encodeURIComponent(
          color
        )}/${encodeURIComponent(po)}`
      )
      .then((res) => {
        debugger
        console.log("Item details response:", res.data);
        const itemlist = JSON.parse(res.data.res);
        if (itemlist && itemlist.length > 0) {
          setItemDetailsData(itemlist);
          toast.success(`✅ Loaded ${itemlist.length} items for consumption`);
          
          // Scroll to the item details section
          setTimeout(() => {
            const itemSection = document.querySelector('[data-section="item-details"]');
            if (itemSection) {
              itemSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
          }, 100);
        } else {
          setItemDetailsData([]);
          toast.warning("⚠️ No items found for the selected criteria");
        }
      })
      .catch((err) => {
        console.error("Error loading item list:", err);
        toast.error("❌ Failed to load item list. Please try again.");
        setItemDetailsData([]);
      });
  };

  // Filter handler for Item Details table
  const handleItemFilterChange = (field, value) => {
    setItemFilters((prev) => ({ ...prev, [field]: value }));
    setTimeout(() => {
      const element = document.getElementById(`item-${field}`);
      if (element) element.focus();
    }, 0);
  };

  // Filtered item data
  const filteredItemData = itemDetailsData?.filter((row) =>
    Object.keys(itemFilters).every((key) =>
      row[key]
        ?.toString()
        .toLowerCase()
        .includes(itemFilters[key]?.toLowerCase() || "")
    )
  );

  /**
   * RATIO SECTION HANDLER: Adds a new fabric ratio details section for selected item
   * Purpose: Allows multiple ratio configurations for cutting consumption calculations
   * Parameters: item - The selected item from itemDetailsData
   * Side Effects: Adds new ratio section below existing ones with unique ID
   */
  const handleRatioClick = async (item) => {
    // Use selectedItemsList data (same as upper section) instead of sizeOption
    if (!selectedItemsList || selectedItemsList.length === 0) {
      toast.warning("No selected items available. Please add items first.");
      return;
    }

    try {
      // Get all unique sizes from selectedItemsList (same logic as upper section)
      const allSizes = [
        ...new Set(selectedItemsList.map((item) => item.sizeName)),
      ].sort((a, b) => {
        // Standard size sorting: S, M, L, XL, 2XL, 3XL
        const sizeOrder = { S: 1, M: 2, L: 3, XL: 4, "2XL": 5, "3XL": 6 };
        return (sizeOrder[a] || 999) - (sizeOrder[b] || 999);
      });
      
      // Create matrix: color x size (same logic as upper section)
      const matrix = {};
      selectedItemsList.forEach((listItem) => {
        // Only include items that match selected POs and Colors
        if (selectedPOs.has(listItem.po) && selectedColors.has(listItem.color)) {
          if (!matrix[listItem.color]) {
            matrix[listItem.color] = {};
          }
          if (!matrix[listItem.color][listItem.sizeName]) {
            matrix[listItem.color][listItem.sizeName] = 0;
          }
          matrix[listItem.color][listItem.sizeName] += parseInt(listItem.qty) || 0;
        }
      });

      // Get the first selected color data (or aggregate all colors if multiple selected)
      const selectedColorsArray = Array.from(selectedColors);
      const firstSelectedColor = selectedColorsArray[0];
      
      // Extract EXACT size names and quantities from matrix (same as upper section)
      const sizes = [...allSizes, 'Total']; // Add total column
      const actualQuantities = allSizes.map(size => matrix[firstSelectedColor]?.[size] || 0);
      
      // Calculate total quantity
      const totalQuantity = actualQuantities.reduce((sum, val) => sum + val, 0);
      actualQuantities.push(totalQuantity);
      
      // Auto-increment marker number based on existing ratio sections for this item
      const existingRatiosForItem = ratioSections.filter(section => section.item.ItemName === item.ItemName)
        .sort((a, b) => a.id - b.id); // Sort by creation order (ID)
      const nextMarkerNumber = `1.${existingRatiosForItem.length + 1}`;
      
      // Initialize with default Lay Qty (user can change this)
      const defaultLayQty = 100;
      
      // Determine starting quantities for this ratio section
      let startingQuantities;
      if (existingRatiosForItem.length > 0) {
        // Use balance from the LAST (most recent) ratio section as starting point
        const lastRatio = existingRatiosForItem[existingRatiosForItem.length - 1];
        startingQuantities = [...(lastRatio.sizeMatrix.balances || actualQuantities)];
        console.log("=== DEBUG: Using balance from last ratio as starting quantities ===");
        console.log("Last ratio balance:", lastRatio.sizeMatrix.balances);
        console.log("Starting quantities for new ratio:", startingQuantities);
      } else {
        // First ratio section - use original quantities from upper section
        startingQuantities = [...actualQuantities];
        console.log("=== DEBUG: First ratio - using original quantities ===");
        console.log("Starting quantities:", startingQuantities);
      }
      
      // Initialize with starting quantities as balance (user will modify ratios to consume from these)
      const balances = [...startingQuantities];
      
      // Initialize ratios with 0s (user will set these) - include one extra for total
      const ratios = new Array(sizes.length).fill(0); // sizes.length already includes 'Total'
      const totalRatio = 0; // Initial total is 0
      
      // Initialize calculated quantities with 0s (will be calculated when user sets ratios)
      const calculatedQuantities = new Array(sizes.length).fill(0);

      console.log("=== DEBUG: Array initialization ===");
      console.log("Sizes array:", sizes, "length:", sizes.length);
      console.log("allSizes array:", allSizes, "length:", allSizes.length);
      console.log("Ratios array:", ratios, "length:", ratios.length);
      console.log("Starting quantities:", startingQuantities, "length:", startingQuantities.length);
      console.log("Auto-incremented marker:", nextMarkerNumber);
      const newRatioSection = {
        id: Date.now(), // Unique ID for each ratio section
        item: item,
        ratioFormData: {
          itemName: item.ItemName || '',
          markerNo: nextMarkerNumber, // Auto-incremented marker number
          layQty: defaultLayQty, // Default Lay Qty (user can change)
          noOfParts: 0,
          markerConsPc: item.BookingConsumption || 0,
          markerConsTtl: (item.BookingConsumption || 0) * defaultLayQty,
          fabricWidth: 0,
          cuttWidth: 0,
          shrinkageWash: 0,
          shrinkageSteam: 0,
          markerLength: 0,
          markerLengthInch: 0,
          markerEfficiency: 0,
          ratioTotal: totalRatio,
          totalQty: 0 // Will be calculated when user sets ratios
        },
        sizeMatrix: {
          sizes: sizes,
          ratios: ratios,
          quantities: calculatedQuantities, // Start with 0s, will be calculated
          balances: balances // Start with quantities available from previous ratio or original
        },
        // Store starting quantities for this ratio (balance from previous or original)
        originalQuantities: startingQuantities,
        originalMatrixData: matrix
      };
      
      setRatioSections(prev => [...prev, newRatioSection]);
      toast.success(`Added ratio section with exact quantities from upper section: ${actualQuantities.slice(0, -1).join(', ')} (Total: ${totalQuantity})`);
      
    } catch (error) {
      console.error("Error creating ratio section:", error);
      toast.error("Failed to create ratio section. Please try again.");
    }
  };

  /**
   * RATIO FORM HANDLER: Updates specific ratio section form data and recalculates dependent values
   * Purpose: Maintains data integrity with automatic calculations for specific ratio section
   * Parameters: sectionId - ID of the ratio section to update
   */
  const handleRatioFormChange = (sectionId, field, value) => {
    setRatioSections(prev => prev.map(section => {
      if (section.id === sectionId) {
        const updatedData = { ...section.ratioFormData, [field]: value };
        let updatedMatrix = { ...section.sizeMatrix };
        
        // When Lay Qty changes, recalculate quantities and balances
        if (field === 'layQty') {
          const newLayQty = parseFloat(value) || 0;
          
          // Recalculate quantities: quantity = ratio × new layQty
          updatedMatrix.quantities = updatedMatrix.ratios.map(ratio => ratio * newLayQty);
          
          // Update total quantity
          updatedData.totalQty = updatedMatrix.quantities[updatedMatrix.quantities.length - 1];
        }
        
        // Calculate markerEfficiency when markerLength changes
        if (field === 'markerLength' && updatedData.ratioTotal > 0) {
          updatedData.markerEfficiency = ((parseFloat(updatedData.markerLength) || 0) / updatedData.ratioTotal * 100).toFixed(2);
        }

        // Calculate Marker Cons. Pc (Yds) and Marker Cons. TTL when markerLength, markerLengthInch, or related fields change
        if (field === 'markerLength' || field === 'markerLengthInch' || field === 'layQty') {
          const markerLengthYds = parseFloat(updatedData.markerLength) || 0;
          const markerLengthInch = parseFloat(updatedData.markerLengthInch) || 0;
          const ratioTotal = parseFloat(updatedData.ratioTotal) || 0;
          const totalQty = parseFloat(updatedData.totalQty) || 0;
          
          // Total Marker Length (Yds) = Mkr Lgth(Yds) + (Inch / 36)
          const totalMarkerLengthYds = markerLengthYds + (markerLengthInch / 36);
          
          // Marker Cons. Pc (Yds) = Total Marker Length (Yds) / Ratio Total
          if (ratioTotal > 0) {
            updatedData.markerConsPc = totalMarkerLengthYds / ratioTotal;
          } else {
            updatedData.markerConsPc = 0;
          }
          
          // Marker Cons. TTL = Total Qty * Marker Cons. Pc (Yds)
          updatedData.markerConsTtl = totalQty * updatedData.markerConsPc;
        }

        return { ...section, ratioFormData: updatedData, sizeMatrix: updatedMatrix };
      }
      return section;
    }));
  };

  /**
   * SIZE MATRIX HANDLER: Updates size ratio matrix for specific section and recalculates quantities
   * Purpose: Manages size-wise ratio distribution for cutting requirements per section
   * Parameters: sectionId - ID of the ratio section to update
   */
  const handleSizeMatrixChange = (sectionId, index, field, value) => {
    console.log("=== handleSizeMatrixChange ===", { sectionId, index, field, value });
    
    setRatioSections(prev => {
      // First, update the specific section's ratio/quantity
      const updatedSections = prev.map(section => {
        if (section.id === sectionId) {
          // Create a proper deep copy of sizeMatrix
          const updatedMatrix = { 
            sizes: [...section.sizeMatrix.sizes],
            ratios: [...section.sizeMatrix.ratios],
            quantities: [...section.sizeMatrix.quantities],
            balances: [...section.sizeMatrix.balances]
          };
          
          console.log("Before update - ratios:", updatedMatrix.ratios);
          
          // Validate and update the specific field/index
          if (updatedMatrix[field] && index >= 0 && index < updatedMatrix[field].length) {
            updatedMatrix[field][index] = parseFloat(value) || 0;
            console.log("After update - ratios:", updatedMatrix.ratios);
          } else {
            console.error("Invalid update:", { field, index, arrayLength: updatedMatrix[field]?.length });
            return section; // Return unchanged section if invalid
          }
          
          if (field === 'ratios') {
            // Recalculate total ratio (last element)
            const sizeCount = updatedMatrix.sizes.length - 1; // Exclude total column
            let totalRatio = 0;
            for (let i = 0; i < sizeCount; i++) {
              totalRatio += updatedMatrix.ratios[i] || 0;
            }
            updatedMatrix.ratios[updatedMatrix.ratios.length - 1] = totalRatio;
            
            // Recalculate quantities: quantity = ratio × layQty
            const layQty = parseFloat(section.ratioFormData?.layQty) || 0;
            for (let i = 0; i < updatedMatrix.ratios.length; i++) {
              updatedMatrix.quantities[i] = updatedMatrix.ratios[i] * layQty;
            }
            
            // Calculate Marker Cons. Pc (Yds) based on new ratioTotal
            const markerLengthYds = parseFloat(section.ratioFormData?.markerLength) || 0;
            const markerLengthInch = parseFloat(section.ratioFormData?.markerLengthInch) || 0;
            const totalMarkerLengthYds = markerLengthYds + (markerLengthInch / 36);
            const newTotalQty = updatedMatrix.quantities[updatedMatrix.quantities.length - 1];
            
            // Marker Cons. Pc (Yds) = Total Marker Length (Yds) / Ratio Total
            const markerConsPc = totalRatio > 0 ? totalMarkerLengthYds / totalRatio : 0;
            
            // Marker Cons. TTL = Total Qty * Marker Cons. Pc (Yds)
            const markerConsTtl = newTotalQty * markerConsPc;
            
            // Update form data
            const updatedFormData = {
              ...section.ratioFormData, 
              ratioTotal: totalRatio, 
              totalQty: newTotalQty,
              markerConsPc: markerConsPc,
              markerConsTtl: markerConsTtl
            };
            
            console.log("Final ratios:", updatedMatrix.ratios);
            console.log("Final quantities:", updatedMatrix.quantities);
            
            return { ...section, sizeMatrix: updatedMatrix, ratioFormData: updatedFormData };
          }
          
          return { ...section, sizeMatrix: updatedMatrix };
        }
        return section;
      });

      // Now recalculate balances for ALL sections in the same state update
      // Group sections by item name and sort by creation order
      const itemGroups = {};
      updatedSections.forEach(section => {
        if (!itemGroups[section.item.ItemName]) {
          itemGroups[section.item.ItemName] = [];
        }
        itemGroups[section.item.ItemName].push(section);
      });

      // Sort each group by ID (creation order)
      Object.keys(itemGroups).forEach(itemName => {
        itemGroups[itemName].sort((a, b) => a.id - b.id);
      });

      // Calculate balances for all sections
      return updatedSections.map(section => {
        // Get sections for this item FROM updatedSections (not from itemGroups which has old data)
        const itemSectionsUpdated = updatedSections
          .filter(s => s.item.ItemName === section.item.ItemName)
          .sort((a, b) => a.id - b.id);
        
        const currentSectionIndex = itemSectionsUpdated.findIndex(s => s.id === section.id);
        
        if (currentSectionIndex >= 0) {
          // Use the FIRST ratio section's originalQuantities as the global base for ALL calculations
          // This is the true original quantity from the upper section
          const firstRatioSection = itemSectionsUpdated[0];
          const globalOriginalQuantities = firstRatioSection?.originalQuantities;
          
          if (!globalOriginalQuantities) {
            return section;
          }
          
          // Calculate available quantity: global original - all previous sections' usage
          const availableQtyArray = globalOriginalQuantities.map((originalQty, sizeIndex) => {
            let cumulativeUsedQty = 0;
            for (let i = 0; i < currentSectionIndex; i++) {
              // Use updated sections for quantities
              const prevSectionQty = itemSectionsUpdated[i]?.sizeMatrix?.quantities?.[sizeIndex] || 0;
              cumulativeUsedQty += prevSectionQty;
            }
            return Math.max(0, originalQty - cumulativeUsedQty);
          });
          
          // Balance = Available - Current Used
          const updatedBalances = availableQtyArray.map((availableQty, sizeIndex) => {
            const currentUsedQty = section.sizeMatrix?.quantities?.[sizeIndex] || 0;
            return Math.max(0, availableQty - currentUsedQty);
          });
          
          return {
            ...section,
            sizeMatrix: {
              ...section.sizeMatrix,
              balances: updatedBalances
            }
          };
        }
        
        return section;
      });
    });
  };
 

  /**
   * REMOVE RATIO SECTION: Removes a specific ratio section
   * Purpose: Allows users to delete individual ratio configurations
   */
  const removeRatioSection = (sectionId) => {
    setRatioSections(prev => prev.filter(section => section.id !== sectionId));
  };

  const downloadFiles = (style) => {
    if (style) {
      return instance
        .post(
          `cuttingConsumption/DownloadAllFilesFromFtpServer/${encodeURIComponent(
            style
          )}`
        )
        .then((res) => {
          console.log("File Downloaded");
        });
    } else {
      toast.error("Please select a style");
    }
  };

  const filteredDetailsData = detailsData?.filter((row) =>
    Object.keys(detailsFilters).every((key) =>
      row[key].toLowerCase().includes(detailsFilters[key].toLowerCase())
    )
  );

  const handleDetailsFilterChange = (field, value) => {
    setDetailsFilters((prev) => ({ ...prev, [field]: value }));

    setTimeout(() => {
      document.getElementById(field).focus();
    }, 0);
  };

  const handleSubmitDetails = async () => {

    const formData = new FormData();

    filteredDetailsData.forEach((row, index) => {
      if (row.CuttingConsumption > 0) {
        if (row._file) {
          formData.append(`detailsData[${index}].File`, row._file);
        }

        // attach metadata
        formData.append(`detailsData[${index}].Id`, row.Id || 0);
        formData.append(`detailsData[${index}].MasterId`, row.MasterId || 0);
        formData.append(
          `detailsData[${index}].style`,
          filteredDetailsData[0]?.Style || "0"
        );
        formData.append(`detailsData[${index}].Shade`, row.Shade || "");
        formData.append(
          `detailsData[${index}].CutableWidth`,
          row.CutableWidth || 0
        );
        formData.append(
          `detailsData[${index}].grnconsumption`,
          row.grnconsumption || 0
        );
        formData.append(
          `detailsData[${index}].bookingconsumption`,
          row.bookingconsumption || 0
        );
        formData.append(
          `detailsData[${index}].CuttingConsumption`,
          row.CuttingConsumption || 0
        );
        formData.append(`detailsData[${index}].FileUrl`, row.FileUrl || ""); // original file name
        formData.append(`detailsData[${index}].active`, 1);
        formData.append(`detailsData[${index}].userid`, globalValue.userid);
        formData.append(
          `detailsData[${index}].adloginid`,
          globalValue.adloginid
        );
      }
    });

    if ([...formData].length === 0) {
      toast.error(`Details data not found!!!`);
      setIsSubmitDisable(false);
      return;
    }

    try {
      const res = await instance.post(
        "CuttingConsumption/UploadBulkCuttingConsumptionFilesToFtpServer",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data.res === "Success") {
        toast.success("Success");
        setDetailsModal(false);
        // setTimeout(() => backToList(), 1200);
      } else { 
        toast.error(`Data not saved!!!`);
        setIsSubmitDisable(false);
      }
    } catch (error) {
      console.error("Upload failed", error);
      toast.error("Error uploading files");
      setIsSubmitDisable(false);
    }
  };

  const handleSubmitMaster = async () => {

    const formData = new FormData();

    data.forEach((row, index) => {
      // if (row.CuttingConsumption > 0) {
      if (row._file) {
        formData.append(`masterData[${index}].File`, row._file);
      }

      // attach metadata
      formData.append(`masterData[${index}].Id`, row.id || 0);
      formData.append(`masterData[${index}].style`, data[0].Style || "0");
      formData.append(
        `masterData[${index}].CuttingConsumption`,
        row.CuttingConsumption || 0
      );
      formData.append(
        `masterData[${index}].markerefficiency`,
        row.markerefficiency || 0
      );
      formData.append(
        `masterData[${index}].cuttingwastage`,
        row.cuttingwastage || 0
      );
      formData.append(
        `masterData[${index}].cuttingwidth`,
        row.cuttingwidth || 0
      );
      formData.append(`masterData[${index}].singwash`, row.singwash || 0);
      formData.append(`masterData[${index}].sikstm`, row.sikstm || 0);
      formData.append(`masterData[${index}].totalRatio`, row.totalRatio || 0);
      formData.append(`masterData[${index}].FileUrl`, row.FileUrl || ""); // original file name
      formData.append(`detailsData[${index}].active`, 1);
      formData.append(`detailsData[${index}].userid`, globalValue.userid);
      formData.append(`detailsData[${index}].adloginid`, globalValue.adloginid);
      // }
    });

    if ([...formData].length === 0) {
      toast.error(`Details data not found!!!`);
      setIsSubmitDisable(false);
      return;
    }

    try {
      const res = await instance.post(
        "CuttingConsumption/UploadBulkCuttingConsumptionFilesToFtpServer_Master",
        formData,
        { headers: { "Content-Type": "multipart/form-data" } }
      );

      if (res.data.res === "Success") {
        toast.success("Success");
        setTimeout(() => backToList(), 1200);
      } else {
        toast.error(`Data not saved!!!`);
        setIsSubmitDisable(false);
      }
    } catch (error) {
      console.error("Upload failed", error);
      toast.error("Error uploading files");
      setIsSubmitDisable(false);
    }
  };

  var ColumnsDetails = [
    {
      title: "Shade",
      field: "Shade",

      filterComponent: () => (
        <input
          type="text"
          id="Shade"
          value={detailsFilters.Shade}
          onChange={(e) => handleDetailsFilterChange("Shade", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
    {
      title: "CSV",
      field: "csv",

      filterComponent: () => (
        <input
          type="text"
          id="Shade"
          value={detailsFilters.csv}
          onChange={(e) => handleDetailsFilterChange("csv", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },

    {
      title: "RSV",
      field: "rsv",

      filterComponent: () => (
        <input
          type="text"
          id="Shade"
          value={detailsFilters.rsv}
          onChange={(e) => handleDetailsFilterChange("rsv", e.target.value)}
          style={filterInputStyle}
        />
      ),
    },
    {
      title: "Cutable Width",
      field: "CutableWidth",

      filterComponent: () => (
        <input
          type="text"
          id="CutableWidth"
          value={detailsFilters.CutableWidth}
          onChange={(e) =>
            handleDetailsFilterChange("CutableWidth", e.target.value)
          }
          style={filterInputStyle}
        />
      ),
    },
    {
      title: "Quantity (yds)",
      field: "quantity",
      filtering: false,
    },
    {
      title: "Booking Cons.",
      field: "bookingconsumption",
      filtering: false,
    },
    {
      title: "Grn Cons.",
      field: "grnconsumption",
      filtering: false,
    },

    {
      title: "Cutting Consumption",
      field: "CuttingConsumption",
      filtering: false,
      render: (props, olddata) => {
        return (
          <input
            type="Number"
            style={{ height: "30px", padding: "1px" }}
            value={props.CuttingConsumption}
            onChange={(e) => {
              props.CuttingConsumption = e.target.value;
            }}
          />
        );
      },
    },

    {
      title: "Upload File",
      field: "FileUrl",
      filtering: false,
      render: (rowData) => {
        const handleFileChange2 = (e) => {
          const file = e.target.files[0];
          if (file) {
            rowData.isChanged = 1;
            rowData._file = file;
            rowData.FileUrl = file.name;
            rowData.FilePreviewUrl = URL.createObjectURL(file);
          }
        };

        return (
          <div>
            <input
              type="file"
              style={{ display: "none" }}
              id={`fileInput_details-${rowData.tableData.id}`}
              onChange={handleFileChange2}
            />

            <label
              htmlFor={`fileInput_details-${rowData.tableData.id}`}
              style={{
                textAlign: "left",
                background: "#007bff",
                color: "#fff",
                padding: "5px 10px",
                borderRadius: "5px",
                cursor: "pointer",
              }}
            >
              Upload
            </label>

            {/* Show preview if user uploaded a new file */}
            {rowData.isChanged === 1 && rowData.FilePreviewUrl && (
              <a
                href={rowData.FilePreviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ marginLeft: "12px", color: "blue", cursor: "pointer" }}
              >
                View
              </a>
            )}

            {/* Show existing file if no new file is uploaded */}
            {(!rowData.isChanged || rowData.isChanged == 0) &&
              rowData.FileUrl && (
                <a
                  href={`${CommonBaseURL}CuttingConsumption/${rowData.FileUrl}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    marginLeft: "12px",
                    color: "blue",
                    cursor: "pointer",
                  }}
                >
                  View
                </a>
              )}
          </div>
        );
      },
    },
  ];

  const recalculateRunningBalances = (data, layqtyValue) => {
    debugger;
    setShowUpdateButton(true);
    setSizeRatioVersionNewShow(false);

    console.log("Show Button" + showUpdateButton);

    let updated = [...data];

    // 🔹 STEP 1 — Calculate balances by SIZE (your working logic)
    const groupedBySize = updated.reduce((acc, item) => {
      acc[item.size] = acc[item.size] || [];
      acc[item.size].push(item);
      return acc;
    }, {});

    Object.keys(groupedBySize).forEach((sizeKey) => {
      const group = groupedBySize[sizeKey].sort(
        (a, b) => a.version - b.version
      );

      for (let i = 0; i < group.length; i++) {
        const item = group[i];
        const ratio = parseInt(item.ratio) || 0;
        // const layqty = parseInt(layqtyValue) || 0;
        const layqty = parseInt(item.layqty) || 0;
        // Running balance logic
        if (i === 0) {
          item.runningbalance = item.qty;
        } else {
          item.runningbalance = group[i - 1].balance;
        }

        const allowedRunning =
          item.runningbalance < 0 ? 0 : item.runningbalance + 1;
        const potentialTaken = ratio * layqty;

        // Calculate and store sizeqty
        item.sizeqty = potentialTaken <= allowedRunning ? potentialTaken : 0;

        // Calculate size balance
        item.sizeBalance = item.runningbalance - item.sizeqty;
        item.balance = item.sizeBalance;
      }
    });

    // 🔹 STEP 2 — Now calculate totals by VERSION
    const groupedByVersion = updated.reduce((acc, item) => {
      acc[item.version] = acc[item.version] || [];
      acc[item.version].push(item);
      return acc;
    }, {});

    Object.keys(groupedByVersion).forEach((versionKey) => {
      const group = groupedByVersion[versionKey];

      const ratiototal = group.reduce(
        (sum, it) =>
          sum +
          ((Number(it.sizeqty) || 0) > 0 && (Number(it.ratio) || 0) > 0
            ? Number(it.ratio) || 0
            : 0),
        0
      );
      const totalqtypcs = group.reduce(
        (sum, it) => sum + (Number(it.sizeqty) || 0),
        0
      );
      const totalbalance = group.reduce(
        (sum, it) => sum + (Number(it.sizeBalance) || 0),
        0
      );

      const markerconspcs =
        ratiototal > 0
          ? parseFloat(
              (Number(group[0]?.markerlengthyds || 0) +
                Number(group[0]?.markerlengthinch || 0) / 36) /
                ratiototal
            ).toFixed(6)
          : 0;

      // Assign version totals to each item in that version
      group.forEach((it) => {
        it.ratiototal = ratiototal;
        it.totalqtypcs = totalqtypcs;
        it.totalbalance = totalbalance;
        it.markerconspcs = markerconspcs;
      });
    });

    return updated;
  };

  const resetForm = () => {
    // Reset all dropdown selections (except Floor - keep it loaded)
    setSelectedFloor({ label: "", value: "" });
    // setFloorOption([]); // Don't clear floor options
    
    // Reset dates to their default values instead of clearing them
    const today = new Date();
    setFromDate(today.toISOString().split('T')[0]); // Current date
    const next7Days = new Date(today.getTime() + (7 * 24 * 60 * 60 * 1000));
    setToDate(next7Days.toISOString().split('T')[0]); // 7 days from current date
    
    setSelectedBuyer({
      label: "",
      value: "",
    });
    setBuyerOption([]);
    setSeasonOption([]);
    setSelectedSeason({ label: "", value: "" });
    setStyleOption([]);
    setSelectedStyle([]);
    setSelectedStyleList("");
    setBuyDateOption([]);
    setSelectedBuyDate({ label: "", value: "" });
    setSelectedGmtColor({ label: "", value: "" });
    setGmtColorOption([]);
    
    // Reset all data tables
    setData([]);
    setSizeOption([]);
    setSizeRatioOption([]);
    setSizeRatioVersion([]);
    setSizeRatioVersionNew([]);
    setSizeRatioVersionNewShow(false);
    
    // Reset Planning Job List
    setPlanJobData({});
    setSelectedPlanJobRows([]);
    setShowJobDetailsModal(false);
    setCurrentJobDetails([]);
    setCurrentJobInfo(null);
    setSelectedJobDetails([]);
    
    // Reset Selected Items List
    setSelectedItemsList([]);
    
    // Reset Item Details
    setItemDetailsData([]);
    setItemFilters({});
    
    // Reset Details Modal
    setDetailsModal(false);
    setDetailsData([]);
    setDetailsFilters([]);
    
    // Reset other states
    setShowSizeRatio(true);
    setShowUpdateButton(false);
    setItemMasterId(0);
    setIsSubmitDisable(false);
  };

  const handleEdit = (ratioData) => {
    setShowSizeRatio(false);
    const updated = sizeRatioOption.map((sizeItem) => {
      const matched = ratioData.find((r) => r.size === sizeItem.size);

      return {
        ...sizeItem,
        id: matched ? matched.id : sizeItem.id,
        ratio: matched ? matched.ratio : sizeItem.ratio,
        comments: matched ? matched.comments : sizeItem.comments,
      };
    });

    setSizeRatioOption(updated);
  };

  const groups = sizeRatioVersion.reduce((acc, item) => {
    if (!acc[item.version]) acc[item.version] = [];
    acc[item.version].push(item);
    return acc;
  }, {});

  const versions = Object.keys(groups).sort((a, b) => Number(a) - Number(b));
  const maxVersion = versions.length
    ? Math.max(...versions.map((v) => Number(v)))
    : 0;
  const maxSizes = versions.length
    ? Math.max(...versions.map((v) => groups[v].length))
    : 0;
  const totalCols = 1 + maxSizes + 1; // 1 label + size cols + 1 action column

  // Input style for Item Details table - Compact
  const inputStyle = {
    padding: "4px 6px",
    margin: "0px",
    width: "100%",
    height: "28px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    color: "#212529",
    backgroundColor: "#fff",
    outline: "none",
    boxSizing: "border-box",
    fontSize: "11px",
  };

  // Item filter input style - Compact
  const itemFilterInputStyle = {
    width: "100%",
    height: "26px",
    border: "1px solid #ced4da",
    borderRadius: "3px",
    fontSize: "11px",
    padding: "3px 6px",
    margin: "0px",
    boxSizing: "border-box",
    outline: "none",
    backgroundColor: "#fff",
  };

  // MaterialTable columns for Item Details
  const itemColumns = [
    {
      title: "Item Category",
      field: "Category",
      filtering: false,
      width: "80px",
    },
    {
      title: "Item Name",
      field: "ItemName",
      width: "120px",
      filterComponent: () => (
        <input
          type="text"
          id="item-ItemName"
          value={itemFilters.ItemName || ""}
          onChange={(e) => handleItemFilterChange("ItemName", e.target.value)}
          style={itemFilterInputStyle}
        />
      ),
      render: (props) => (
        <div className="tooltip-wrapper">
          <input
            type="text"
            value={props.ItemName}
            readOnly
            style={{
              height: "24px",
              padding: "3px 6px",
              border: "1px solid #ced4da",
              width: "100%",
              background: "transparent",
              textAlign: "center",
              cursor: "default",
              fontSize: "11px",
              borderRadius: "3px",
            }}
          />
          <span className="tooltip-text">{props.ItemName}</span>
        </div>
      ),
    },
    {
      title: "Item Code",
      field: "BItemCode",
      width: "100px",
      filterComponent: () => (
        <input
          type="text"
          id="item-BItemCode"
          value={itemFilters.BItemCode || ""}
          onChange={(e) => handleItemFilterChange("BItemCode", e.target.value)}
          style={itemFilterInputStyle}
        />
      ),
      render: (props) => (
        <div className="tooltip-wrapper">
          <input
            type="text"
            value={props.BItemCode}
            readOnly
            style={{
              height: "24px",
              padding: "3px 6px",
              border: "1px solid #ced4da",
              width: "100%",
              background: "transparent",
              textAlign: "center",
              cursor: "default",
              fontSize: "11px",
              borderRadius: "3px",
            }}
          />
          <span className="tooltip-text">{props.BItemCode}</span>
        </div>
      ),
    },
    {
      title: "Item Description",
      field: "Remarks",
      filtering: false,
      width: "150px",
      render: (props) => (
        <div className="tooltip-wrapper">
          <input
            type="text"
            value={props.Remarks}
            readOnly
            style={{
              height: "24px",
              padding: "3px 6px",
              border: "1px solid #ced4da",
              width: "100%",
              background: "transparent",
              textAlign: "center",
              cursor: "default",
              fontSize: "11px",
              borderRadius: "3px",
            }}
          />
          <span className="tooltip-text">{props.Remarks}</span>
        </div>
      ),
    },
    {
      title: "Item Color",
      field: "ColorName",
      filtering: false,
      width: "100px",
      render: (props) => (
        <div className="tooltip-wrapper">
          <input
            type="text"
            value={props.ColorName || ''}
            readOnly
            style={{
              height: "24px",
              padding: "3px 6px",
              border: "1px solid #ced4da",
              width: "100%",
              background: "transparent",
              textAlign: "center",
              cursor: "default",
              fontSize: "11px",
              borderRadius: "3px",
            }}
          />
          <span className="tooltip-text">{props.ColorName || ''}</span>
        </div>
      ),
    },
    {
      title: "Color Code",
      field: "ColorCode",
      width: "100px",
      filterComponent: () => (
        <input
          type="text"
          id="item-ColorCode"
          value={itemFilters.ColorCode || ""}
          onChange={(e) => handleItemFilterChange("ColorCode", e.target.value)}
          style={itemFilterInputStyle}
        />
      ),
    },
    {
      title: "UOM",
      field: "Uom",
      width: "60px",
      filtering: false,
      render: (props) => (
        <span style={{ fontSize: "11px" }}>
          {props.Uom || '-'}
        </span>
      ),
    },
    {
      title: "Cutting Consumption (pcs)",
      field: "BookingConsumption",
      filtering: false,
      width: "100px",
      render: (props) => (
        <input
          type="number"
          style={inputStyle}
          value={props.BookingConsumption || 0}
          min="0"
          step="0.01"
          onChange={(e) => {
            const newData = [...itemDetailsData];
            const index = newData.findIndex((item) => item.ItemId === props.ItemId);
            if (index !== -1) {
              newData[index].BookingConsumption = e.target.value;
              setItemDetailsData(newData);
            }
          }}
        />
      ),
    },
    {
      title: "Cutt. Wst(%)",
      field: "cuttingwastage",
      filtering: false,
      width: "80px",
      render: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.cuttingwastage || 0}
            min="0"
            onChange={(e) => {
              const newData = [...itemDetailsData];
              const index = newData.findIndex((item) => item.ItemId === props.ItemId);
              if (index !== -1) {
                newData[index].cuttingwastage = e.target.value;
                setItemDetailsData(newData);
              }
            }}
          />
        );
      },
    },
    {
      title: "Mrk Eff(%)",
      field: "markerefficiency",
      filtering: false,
      width: "80px",
      render: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.markerefficiency || 0}
            min="0"
            onChange={(e) => {
              const newData = [...itemDetailsData];
              const index = newData.findIndex((item) => item.ItemId === props.ItemId);
              if (index !== -1) {
                newData[index].markerefficiency = e.target.value;
                setItemDetailsData(newData);
              }
            }}
          />
        );
      },
    },
    {
      title: "Cut Width(Inch)",
      field: "cuttingwidth",
      filtering: false,
      width: "80px",
      render: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.cuttingwidth || 0}
            min="0"
            onChange={(e) => {
              const newData = [...itemDetailsData];
              const index = newData.findIndex((item) => item.ItemId === props.ItemId);
              if (index !== -1) {
                newData[index].cuttingwidth = e.target.value;
                setItemDetailsData(newData);
              }
            }}
          />
        );
      },
    },
    {
      title: "Sikg.% (Wash)",
      field: "singwash",
      filtering: false,
      width: "80px",
      render: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.singwash || 0}
            min="0"
            onChange={(e) => {
              const newData = [...itemDetailsData];
              const index = newData.findIndex((item) => item.ItemId === props.ItemId);
              if (index !== -1) {
                newData[index].singwash = e.target.value;
                setItemDetailsData(newData);
              }
            }}
          />
        );
      },
    },
    {
      title: "Sikg.% (Stm.)",
      field: "sikstm",
      filtering: false,
      width: "80px",
      render: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.sikstm || 0}
            min="0"
            onChange={(e) => {
              const newData = [...itemDetailsData];
              const index = newData.findIndex((item) => item.ItemId === props.ItemId);
              if (index !== -1) {
                newData[index].sikstm = e.target.value;
                setItemDetailsData(newData);
              }
            }}
          />
        );
      },
    },
    {
      title: "Ratio Total",
      field: "totalRatio",
      filtering: false,
      width: "80px",
      render: (props) => {
        return (
          <input
            type="number"
            style={inputStyle}
            value={props.totalRatio || 0}
            min="0"
            onChange={(e) => {
              const newData = [...itemDetailsData];
              const index = newData.findIndex((item) => item.ItemId === props.ItemId);
              if (index !== -1) {
                newData[index].totalRatio = e.target.value;
                setItemDetailsData(newData);
              }
            }}
          />
        );
      },
    },
    {
      title: "Details",
      field: "Details",
      filtering: false,
      width: "70px",
      render: (props) => {
        return (
          <button
            className="btn btn-info btn-sm"
            style={{
              padding: "3px 8px",
              fontSize: "10px",
              height: "24px",
              borderRadius: "3px",
              fontWeight: "500",
            }}
            onClick={(e) => {
              setDetailsModal(true);
              setDetailsData(props.details || []);
            }}
          >
            Details
          </button>
        );
      },
    },
  ];

  const closeRatioSection = (save) => {
    if (save) {
      // Save the changes if needed
      console.log("Saving ratio section changes");
    }
    setSizeRatioVersionNewShow(false);
  };

  return (
    <div>
      <ToastLoad />
      
      {/* Notification Bar */}
      <div className="notification-bar-container">
        {/* Success/Info Notifications */}
        <div className="notification-card notification-info">
          <div className="notification-icon">
            <i className="fas fa-info-circle"></i>
          </div>
          <div className="notification-content">
            <h6 className="notification-title">
              Next 7 Days Jobs List 
              <i 
                className="fas fa-bell" 
                style={{ 
                  marginLeft: "8px", 
                  color: "#ffc107", 
                  fontSize: "14px",
                  cursor: "pointer",
                  transition: "color 0.2s ease"
                }}
                onClick={() => setShowPlanningJobModal(true)}
                onMouseEnter={(e) => e.target.style.color = "#ff8c00"}
                onMouseLeave={(e) => e.target.style.color = "#ffc107"}
                title="Click to view Planning Job List"
              ></i>
            </h6>
          </div>
          <button className="notification-close" onClick={() => {}}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        {/* Warning/Alert Notifications */}
        {/* {(selectedStyle.length > 0 && sizeRatioVersionNew.length === 0) && (
          <div className="notification-card notification-warning">
            <div className="notification-icon">
              <i className="fas fa-exclamation-triangle"></i>
            </div>
            <div className="notification-content">
              <h6 className="notification-title">Size Ratio Required</h6>
              <p className="notification-message">
                Please select size ratio version for the selected style to proceed with consumption calculation.
              </p>
            </div>
            <button className="notification-close" onClick={() => {}}>
              <i className="fas fa-times"></i>
            </button>
          </div>
        )} */}

        {/* Status Notifications */}
        {/* {selectedItemsList.length > 0 && (
          <div className="notification-card notification-success">
            <div className="notification-icon">
              <i className="fas fa-check-circle"></i>
            </div>
            <div className="notification-content">
              <h6 className="notification-title">Items Selected</h6>
              <p className="notification-message">
                {selectedItemsList.length} item(s) selected for cutting consumption processing. Review and save to continue.
              </p>
            </div>
            <button className="notification-close" onClick={() => {}}>
              <i className="fas fa-times"></i>
            </button>
          </div>
        )} */}
      </div>

      {/* Compact Filter Section - Hidden since it's now in popup modal */}
      {false && (
      <div
        style={{
          backgroundColor: "#f8f9fa",
          padding: "12px 15px",
          borderRadius: "4px",
          marginBottom: "15px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        <div
          style={{
            display: "flex",
            gap: "10px",
            alignItems: "center",
            flexWrap: "wrap",
          }}
        >
          {/* Floor - First in cascade */}
          <div
            style={{
              flex: "1 1 auto",
              minWidth: "200px",
              maxWidth: "250px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <label
              style={{
                fontSize: "12px",
                fontWeight: "600",
                marginRight: "6px",
                marginBottom: "0",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Floor:
            </label>
            <Controller
              render={({ onChange, value }) => (
                <Select
                  styles={{
                    control: (base) => ({
                      ...base,
                      minHeight: "32px",
                      fontSize: "12px",
                      minWidth: "130px",
                      width: "100%",
                    }),
                    valueContainer: (base) => ({
                      ...base,
                      padding: "2px 8px",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      fontSize: "12px",
                      color: "#212529",
                    }),
                    input: (base) => ({
                      ...base,
                      margin: "0px",
                      padding: "0px",
                    }),
                    menu: (provided) => ({
                      ...provided,
                      zIndex: 9999,
                      fontSize: "12px",
                    }),
                    dropdownIndicator: (base) => ({ ...base, padding: "4px" }),
                    clearIndicator: (base) => ({ ...base, padding: "4px" }),
                  }}
                  options={floorOption}
                  onChange={(e) => {
                    onChange(e.label);
                    setSelectedFloor({ label: e.label, value: e.value });
                    // Clear all dependent dropdowns
                    setBuyerOption([]);
                    setSelectedBuyer({ label: "", value: "" });
                    setSeasonOption([]);
                    setSelectedSeason({ label: "", value: "" });
                    setStyleOption([]);
                    setSelectedStyle({ label: "", value: "" });
                    setBuyDateOption([]);
                    setSelectedBuyDate({ label: "", value: "" });
                    setGmtColorOption([]);
                    setSelectedGmtColor({ label: "", value: "" });
                    setSizeOption([]);
                    setSizeRatioOption([]);
                    setData([]);
                    // Load buyers for selected floor
                    loadBuyer(e.value);
                  }}
                  value={{
                    value: selectedFloor.value,
                    label: selectedFloor.label,
                  }}
                />
              )}
              name="floor"
              control={control}
            />
          </div>

          {/* From Date */}
          <div
            style={{
              flex: "1 1 auto",
              minWidth: "200px",
              maxWidth: "250px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <label
              style={{
                fontSize: "12px",
                fontWeight: "600",
                marginRight: "6px",
                marginBottom: "0",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              From Date:
            </label>
            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              style={{
                height: "32px",
                fontSize: "12px",
                minWidth: "130px",
                width: "100%",
                padding: "2px 8px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                outline: "none",
              }}
            />
          </div>

          {/* To Date */}
          <div
            style={{
              flex: "1 1 auto",
              minWidth: "200px",
              maxWidth: "250px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <label
              style={{
                fontSize: "12px",
                fontWeight: "600",
                marginRight: "6px",
                marginBottom: "0",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              To Date:
            </label>
            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              style={{
                height: "32px",
                fontSize: "12px",
                minWidth: "130px",
                width: "100%",
                padding: "2px 8px",
                border: "1px solid #ced4da",
                borderRadius: "4px",
                outline: "none",
              }}
            />
          </div>

          {/* Buyer */}
          {/* <div
            style={{
              flex: "1 1 auto",
              minWidth: "200px",
              maxWidth: "250px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <label
              style={{
                fontSize: "12px",
                fontWeight: "600",
                marginRight: "6px",
                marginBottom: "0",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Buyer:
            </label>
            <Controller
              render={({ onChange, value }) => (
                <Select
                  styles={{
                    control: (base) => ({
                      ...base,
                      minHeight: "32px",
                      fontSize: "12px",
                      minWidth: "130px",
                      width: "100%",
                    }),
                    valueContainer: (base) => ({
                      ...base,
                      padding: "2px 8px",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      fontSize: "12px",
                      color: "#212529",
                    }),
                    input: (base) => ({
                      ...base,
                      margin: "0px",
                      padding: "0px",
                    }),
                    menu: (provided) => ({
                      ...provided,
                      zIndex: 9999,
                      fontSize: "12px",
                    }),
                    dropdownIndicator: (base) => ({ ...base, padding: "4px" }),
                    clearIndicator: (base) => ({ ...base, padding: "4px" }),
                  }}
                  options={buyerOption}
                  onChange={(e) => {
                    onChange(e.label);
                    setSelectedBuyer({ label: e.label, value: e.value });
                    // Clear dependent dropdowns
                    setSeasonOption([]);
                    setSelectedSeason({ label: "", value: "" });
                    setStyleOption([]);
                    setSelectedStyle({ label: "", value: "" });
                    setBuyDateOption([]);
                    setSelectedBuyDate({ label: "", value: "" });
                    setGmtColorOption([]);
                    setSelectedGmtColor({ label: "", value: "" });
                    setSizeOption([]);
                    setSizeRatioOption([]);
                    setData([]);
                    // Load seasons for selected floor and buyer
                    if (selectedFloor.value) {
                      loadSeason(selectedFloor.value, e.value);
                    }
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
          </div> */}

          {/* Season */}
          {/* <div
            style={{
              flex: "1 1 auto",
              minWidth: "200px",
              maxWidth: "250px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <label
              style={{
                fontSize: "12px",
                fontWeight: "600",
                marginRight: "6px",
                marginBottom: "0",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Season:
            </label>
            <Controller
              control={control}
              name="season"
              render={({ onChange, value }) => (
                <Select
                  styles={{
                    control: (base) => ({
                      ...base,
                      minHeight: "32px",
                      fontSize: "12px",
                      minWidth: "130px",
                      width: "100%",
                    }),
                    valueContainer: (base) => ({
                      ...base,
                      padding: "2px 8px",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      fontSize: "12px",
                      color: "#212529",
                    }),
                    input: (base) => ({
                      ...base,
                      margin: "0px",
                      padding: "0px",
                    }),
                    menu: (provided) => ({
                      ...provided,
                      zIndex: 9999,
                      fontSize: "12px",
                    }),
                    dropdownIndicator: (base) => ({ ...base, padding: "4px" }),
                    clearIndicator: (base) => ({ ...base, padding: "4px" }),
                  }}
                  options={seasonOption}
                  onChange={(e) => {
                    onChange(e.label);
                    setSelectedSeason({ label: e.label, value: e.value });
                    // Clear dependent dropdowns
                    setStyleOption([]);
                    setSelectedStyle({ label: "", value: "" });
                    setBuyDateOption([]);
                    setSelectedBuyDate({ label: "", value: "" });
                    setGmtColorOption([]);
                    setSelectedGmtColor({ label: "", value: "" });
                    setSizeOption([]);
                    setSizeRatioOption([]);
                    setData([]);
                    // Load styles for selected floor, buyer, and season
                    if (selectedFloor.value && selectedBuyer.value) {
                      loadStyle(selectedFloor.value, selectedBuyer.value, e.value);
                    }
                  }}
                  value={{
                    value: selectedSeason.value,
                    label: selectedSeason.label,
                  }}
                />
              )}
            />
          </div> */}

          {/* Style */}
          {/* <div
            style={{
              flex: "1 1 auto",
              minWidth: "200px",
              maxWidth: "250px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <label
              style={{
                fontSize: "12px",
                fontWeight: "600",
                marginRight: "6px",
                marginBottom: "0",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Style:
            </label>
            <Controller
              control={control}
              name="styleId"
              render={({ onChange, value }) => (
                <Select
                  cacheOptions
                  defaultOptions
                  styles={{
                    control: (base) => ({
                      ...base,
                      minHeight: "32px",
                      fontSize: "12px",
                      minWidth: "130px",
                      width: "100%",
                    }),
                    valueContainer: (base) => ({
                      ...base,
                      padding: "2px 8px",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      fontSize: "12px",
                      color: "#212529",
                    }),
                    input: (base) => ({
                      ...base,
                      margin: "0px",
                      padding: "0px",
                    }),
                    menu: (provided) => ({
                      ...provided,
                      zIndex: 9999,
                      fontSize: "12px",
                    }),
                    dropdownIndicator: (base) => ({ ...base, padding: "4px" }),
                    clearIndicator: (base) => ({ ...base, padding: "4px" }),
                  }}
                  getOptionLabel={(e) => e.label}
                  getOptionValue={(e) => e.value}
                  options={styleOption}
                  onChange={(val) => {
                    setSelectedStyle({ label: val.label, value: val.value });
                    // Clear dependent dropdowns
                    setBuyDateOption([]);
                    setSelectedBuyDate({ label: "", value: "" });
                    setGmtColorOption([]);
                    setSelectedGmtColor({ label: "", value: "" });
                    setSizeOption([]);
                    setSizeRatioOption([]);
                    setData([]);
                    // Conditional logic based on buyer
                    if (selectedFloor.value && selectedBuyer.value && selectedSeason.value) {
                      // If buyer is 1 or 64, load BuyDate (Color will load after BuyDate selection)
                      if (selectedBuyer.value == 1 || selectedBuyer.value == 64) {
                        loadBuyDate(
                          selectedFloor.value,
                          selectedBuyer.value,
                          selectedSeason.value,
                          val.value
                        );
                      } else {
                        // For other buyers, load Color directly
                        loadColor(
                          selectedFloor.value,
                          selectedBuyer.value,
                          selectedSeason.value,
                          val.value
                        );
                      }
                    }
                  }}
                  value={{
                    label: selectedStyle.label,
                    value: selectedStyle.value,
                  }}
                />
              )}
              rules={{ required: "Please Select" }}
            />
          </div> */}

          {/* BuyDate (conditional) */}
          {/* {(selectedBuyer?.value == 1 || selectedBuyer?.value == 64) && (
            <div
              style={{
                flex: "1 1 auto",
                minWidth: "200px",
                maxWidth: "250px",
                display: "flex",
                alignItems: "center",
              }}
            >
              <label
                style={{
                  fontSize: "12px",
                  fontWeight: "600",
                  marginRight: "6px",
                  marginBottom: "0",
                  whiteSpace: "nowrap",
                  flexShrink: 0,
                }}
              >
                BuyDate:
              </label>
              <Controller
                control={control}
                name="buyDate"
                render={({ onChange, value }) => (
                  <Select
                    cacheOptions
                    defaultOptions
                    styles={{
                      control: (base) => ({
                        ...base,
                        minHeight: "32px",
                        fontSize: "12px",
                        minWidth: "130px",
                        width: "100%",
                      }),
                      valueContainer: (base) => ({
                        ...base,
                        padding: "2px 8px",
                      }),
                      singleValue: (base) => ({
                        ...base,
                        fontSize: "12px",
                        color: "#212529",
                      }),
                      input: (base) => ({
                        ...base,
                        margin: "0px",
                        padding: "0px",
                      }),
                      menu: (provided) => ({
                        ...provided,
                        zIndex: 9999,
                        fontSize: "12px",
                      }),
                      dropdownIndicator: (base) => ({
                        ...base,
                        padding: "4px",
                      }),
                      clearIndicator: (base) => ({ ...base, padding: "4px" }),
                    }}
                    getOptionLabel={(e) => e.label}
                    getOptionValue={(e) => e.value}
                    options={buyDateOption}
                    onChange={(val) => {
                      setSelectedBuyDate({
                        label: val.label,
                        value: val.value,
                      });
                      // When BuyDate is selected, load Color
                      setSizeOption([]);
                      setSizeRatioOption([]);
                      setData([]);
                      // Load Color after BuyDate selection
                      if (selectedFloor.value && selectedBuyer.value && selectedSeason.value && selectedStyle.value) {
                        loadColor(
                          selectedFloor.value,
                          selectedBuyer.value,
                          selectedSeason.value,
                          selectedStyle.value
                        );
                      }
                    }}
                    value={{
                      label: selectedBuyDate.label,
                      value: selectedBuyDate.value,
                    }}
                  />
                )}
                rules={{ required: "Please Select" }}
              />
            </div>
          )} */}

          {/* Color */}
          {/* <div
            style={{
              flex: "1 1 auto",
              minWidth: "200px",
              maxWidth: "250px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <label
              style={{
                fontSize: "12px",
                fontWeight: "600",
                marginRight: "6px",
                marginBottom: "0",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              Color:
            </label>
            <Controller
              control={control}
              name="color"
              render={({ onChange, value }) => (
                <Select
                  cacheOptions
                  defaultOptions
                  styles={{
                    control: (base) => ({
                      ...base,
                      minHeight: "32px",
                      fontSize: "12px",
                      minWidth: "130px",
                      width: "100%",
                    }),
                    valueContainer: (base) => ({
                      ...base,
                      padding: "2px 8px",
                    }),
                    singleValue: (base) => ({
                      ...base,
                      fontSize: "12px",
                      color: "#212529",
                    }),
                    input: (base) => ({
                      ...base,
                      margin: "0px",
                      padding: "0px",
                    }),
                    menu: (provided) => ({
                      ...provided,
                      zIndex: 9999,
                      fontSize: "12px",
                    }),
                    dropdownIndicator: (base) => ({ ...base, padding: "4px" }),
                    clearIndicator: (base) => ({ ...base, padding: "4px" }),
                  }}
                  getOptionLabel={(e) => e.label}
                  getOptionValue={(e) => e.value}
                  options={gmtColorOption}
                  onChange={(val) => {
                    setSelectedGmtColor({ label: val.label, value: val.value });
                    setSizeOption([]);
                    setSizeRatioOption([]);
                    setData([]);
                  }}
                  value={{
                    label: selectedGmtColor.label,
                    value: selectedGmtColor.value,
                  }}
                />
              )}
              rules={{ required: "Please Select" }}
            />
          </div> */}

          {/* Action Buttons */}
          <div
            style={{
              flex: "1 1 auto",
              display: "flex",
              justifyContent: "flex-end",
              gap: "6px",
              minWidth: "130px",
            }}
          >
            <button
              type="button"
              className="btn btn-info btn-sm"
              style={{
                padding: "4px 12px",
                fontSize: "12px",
                borderRadius: "3px",
              }}
              onClick={async (e) => {
                setLoadingJobDetails(true);
                try {
                  loadSize();
                  await loadItemList();
                  await loadPlanJobList();
                } catch (error) {
                  console.error("Search error:", error);
                  toast.error("Error during search operation");
                } finally {
                  setLoadingJobDetails(false);
                }
              }}
            >
              <i className="fa fa-search"></i>
            </button>
            <button
              className="btn btn-danger btn-sm"
              style={{
                padding: "4px 12px",
                fontSize: "12px",
                borderRadius: "3px",
              }}
              onClick={resetForm}
            >
              <i className="fa fa-repeat"></i>
            </button>
            <button
              type="button"
              className="btn btn-warning btn-sm"
              style={{
                padding: "4px 12px",
                fontSize: "12px",
                borderRadius: "3px",
              }}
              onClick={backToList}
            >
              <i className="fa fa-arrow-left"></i>
            </button>
          </div>
        </div>
      </div>
      )}

      {/* Loading Overlay */}
      {loadingJobDetails && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "10px",
              textAlign: "center",
              boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
            }}
          >
            <div
              className="spinner-border text-primary"
              role="status"
              style={{ width: "3rem", height: "3rem" }}
            >
              <span className="sr-only">Loading...</span>
            </div>
            <p
              style={{ marginTop: "15px", fontSize: "16px", fontWeight: "500" }}
            >
              Loading job details...
            </p>
          </div>
        </div>
      )}

      {/* Planning Job List - Hidden since it's now in popup modal */}
      {false && (planJobData.items && planJobData.items.length > 0) && (
        <div
          style={{
            backgroundColor: "#fff",
            borderRadius: "4px",
            border: "1px solid #dee2e6",
            overflow: "hidden",
            marginBottom: "15px",
            width: "100%", // Full width
          }}
        >
          <div
            style={{
              backgroundColor: "#3c8dbc",
              color: "#fff",
              padding: "8px 15px",
              fontSize: "13px",
              fontWeight: "600",
              textTransform: "uppercase",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>Planning Job List</span>
            <button
              type="button"
              onClick={clearColumnFilters}
              style={{
                background: "rgba(255,255,255,0.2)",
                border: "1px solid rgba(255,255,255,0.3)",
                color: "#fff",
                padding: "4px 8px",
                borderRadius: "3px",
                fontSize: "11px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "4px",
              }}
              title="Clear all filters"
            >
              <i className="fa fa-times"></i>
              Clear Filters
            </button>
          </div>
          <DataTable
            columns={[
              { name: "ID", selector: (row) => row.id, omit: true },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Line</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.lineName}
                      onChange={(e) => handleColumnFilterChange('lineName', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.lineName,
                sortable: true,
                wrap: true,
                minWidth: "80px",
                grow: 0.7,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Style</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.styleName}
                      onChange={(e) => handleColumnFilterChange('styleName', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.styleName,
                sortable: true,
                wrap: true,
                minWidth: "120px",
                grow: 1.2,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Color</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.color}
                      onChange={(e) => handleColumnFilterChange('color', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.color,
                sortable: true,
                wrap: true,
                minWidth: "110px",
                grow: 1,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Job</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.jobtitle}
                      onChange={(e) => handleColumnFilterChange('jobtitle', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.jobtitle,
                sortable: true,
                wrap: true,
                minWidth: "120px",
                grow: 1.5,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Buyer</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.buyer}
                      onChange={(e) => handleColumnFilterChange('buyer', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.buyer,
                sortable: true,
                wrap: true,
                minWidth: "100px",
                grow: 1.2,
              },
              // {
              //   name: "Brand",
              //   selector: (row) => row.brandname,
              //   sortable: true,
              //   wrap: true,
              //   width: "90px",
              // },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Season</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.season}
                      onChange={(e) => handleColumnFilterChange('season', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.season,
                sortable: true,
                wrap: true,
                minWidth: "90px",
                grow: 1,
              },

              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Part</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.operationid}
                      onChange={(e) => handleColumnFilterChange('operationid', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.operationid,
                sortable: true,
                wrap: true,
                minWidth: "100px",
                grow: 0.8,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>SMV</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.smv}
                      onChange={(e) => handleColumnFilterChange('smv', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.smv,
                sortable: true,
                wrap: true,
                minWidth: "60px",
                maxWidth: "80px",
                grow: 0.5,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>TTL Order</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.orderQty}
                      onChange={(e) => handleColumnFilterChange('orderQty', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.orderQty,
                minWidth: "80px",
                maxWidth: "100px",
                sortable: true,
                grow: 2.0,
                cell: (row) => (
                  <span
                    style={{
                      display: "inline-block",
                      padding: "4px 8px",
                      borderRadius: "12px",
                      backgroundColor: "#007bff",
                      color: "white",
                      fontSize: "11px",
                      fontWeight: "600",
                      minWidth: "45px",
                      textAlign: "center",
                      boxShadow: "0 1px 3px rgba(0,123,255,0.3)"
                    }}
                  >
                    {row.orderQty?.toLocaleString() || 0}
                  </span>
                ),
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Percent</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.addqtypctg}
                      onChange={(e) => handleColumnFilterChange('addqtypctg', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.addqtypctg,
                minWidth: "70px",
                maxWidth: "90px",
                sortable: true,
                grow: 0.5,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Plan QTY</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.jobqty}
                      onChange={(e) => handleColumnFilterChange('jobqty', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.jobqty,
                minWidth: "80px",
                maxWidth: "100px",
                sortable: true,
                grow: 0.6,
                cell: (row) => (
                  <span
                    style={{
                      display: "inline-block",
                      padding: "4px 8px",
                      borderRadius: "12px",
                      backgroundColor: "#28a745",
                      color: "white",
                      fontSize: "11px",
                      fontWeight: "600",
                      minWidth: "45px",
                      textAlign: "center",
                      boxShadow: "0 1px 3px rgba(40,167,69,0.3)"
                    }}
                  >
                    {row.jobqty?.toLocaleString() || 0}
                  </span>
                ),
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Balance</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.balanceQty}
                      onChange={(e) => handleColumnFilterChange('balanceQty', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.balanceQty,
                minWidth: "90px",
                maxWidth: "110px",
                sortable: true,
                grow: 0.8,
                cell: (row) => {
                  const balance = row.balanceQty || 0;
                  const backgroundColor = balance === 0 ? "#6c757d" : balance > 0 ? "#fd7e14" : "#dc3545";
                  return (
                    <span
                      style={{
                        display: "inline-block",
                        padding: "4px 8px",
                        borderRadius: "12px",
                        backgroundColor: backgroundColor,
                        color: "white",
                        fontSize: "11px",
                        fontWeight: "600",
                        minWidth: "45px",
                        textAlign: "center",
                        boxShadow: `0 1px 3px ${backgroundColor}40`
                      }}
                    >
                      {balance.toLocaleString()}
                    </span>
                  );
                },
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Start Date</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.pcd}
                      onChange={(e) => handleColumnFilterChange('pcd', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.pcd,
                minWidth: "90px",
                maxWidth: "110px",
                sortable: true,
                grow: 1.0,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>End Date</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.prodenddate}
                      onChange={(e) => handleColumnFilterChange('prodenddate', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.prodenddate,
                minWidth: "90px",
                maxWidth: "110px",
                sortable: true,
                grow: 0.8,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>PPH</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.pph}
                      onChange={(e) => handleColumnFilterChange('pph', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.pph,
                minWidth: "60px",
                maxWidth: "80px",
                sortable: true,
                grow: 0.5,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>Planned</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.isplanned}
                      onChange={(e) => handleColumnFilterChange('isplanned', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) =>
                  row.isplanned === 1 ? (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "26px",
                        height: "26px",
                        background: "#28a745",
                        borderRadius: "3px",
                        color: "#fff",
                      }}
                      title="Planned"
                    >
                      <i className="fa fa-check"></i>
                    </span>
                  ) : (
                    <span
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: "26px",
                        height: "26px",
                        background: "#ffc107",
                        borderRadius: "3px",
                        color: "#fff",
                      }}
                      title="Not Planned"
                    >
                      <i className="fa fa-times"></i>
                    </span>
                  ),
                minWidth: "70px",
                maxWidth: "90px",
                grow: 0.6,
              },
              {
                name: (
                  <div>
                    <div style={{ marginBottom: "4px" }}>MC</div>
                    <input
                      type="text"
                      placeholder="Filter..."
                      value={columnFilters.noofmachine}
                      onChange={(e) => handleColumnFilterChange('noofmachine', e.target.value)}
                      style={{
                        width: "100%",
                        padding: "2px 4px",
                        fontSize: "10px",
                        border: "1px solid #ddd",
                        borderRadius: "2px",
                        backgroundColor: "#fff",
                      }}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                ),
                selector: (row) => row.noofmachine,
                minWidth: "60px",
                maxWidth: "80px",
                sortable: true,
                grow: 0.5,
              },
            ]}
            data={filteredJobData.items || []}
            highlightOnHover
            fixedHeader
            fixedHeaderScrollHeight="400px"
            pagination
            paginationServer
            paginationTotalRows={filteredJobData.totalCount || 0}
            paginationPerPage={planJobCountPerPage}
            paginationComponentOptions={{
              noRowsPerPage: true,
            }}
            onChangePage={(page) => {
              setLoadingJobDetails(true);
              setPlanJobPage(page);
            }}
            selectableRows
            selectableRowsHighlight
            selectableRowSelected={(row) => {
              // Check if this row is in our selected rows array
              return selectedPlanJobRows.some(selectedRow => selectedRow?.id === row.id);
            }}
            onSelectedRowsChange={handleJobCheckboxChange}
            customStyles={{
              rows: {
                style: {
                  minHeight: "36px",
                  fontSize: "12px",
                },
              },
              headCells: {
                style: {
                  fontSize: "11px",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  backgroundColor: "#f8f9fa",
                  color: "#495057",
                  padding: "8px 6px",
                  borderBottom: "2px solid #dee2e6",
                },
              },
              cells: {
                style: {
                  fontSize: "12px",
                  padding: "6px",
                },
              },
            }}
            noHeader={true}
          />
        </div>
      )}

      {/* Job Details Modal - Improved Design */}
      <Modal
        show={showJobDetailsModal}
        onHide={handleCloseModal}
        size="xl"
        centered
      >
        <Modal.Header
          closeButton
          style={{
            backgroundColor: "#3c8dbc",
            color: "#fff",
            padding: "12px 20px",
            borderBottom: "none",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Modal.Title style={{ fontSize: "16px", fontWeight: "600" }}>
            Job Details - {currentJobInfo?.jobtitle}
          </Modal.Title>
          <button
            type="button"
            onClick={clearJobDetailsColumnFilters}
            style={{
              background: "rgba(255,255,255,0.2)",
              border: "1px solid rgba(255,255,255,0.3)",
              color: "#fff",
              padding: "4px 8px",
              borderRadius: "3px",
              fontSize: "11px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "4px",
            }}
            title="Clear all filters"
          >
            <i className="fa fa-times"></i>
            Clear Filters
          </button>
        </Modal.Header>
        <Modal.Body style={{ padding: "15px 20px" }}>
          <div
            style={{
              backgroundColor: "#fff",
              border: "1px solid #dee2e6",
              borderRadius: "4px",
              overflow: "hidden",
            }}
          >
            <DataTable
              columns={[
                {
                  name: (
                    <div>
                      <div style={{ marginBottom: "4px" }}>PO</div>
                      <input
                        type="text"
                        placeholder="Filter..."
                        value={jobDetailsColumnFilters.po}
                        onChange={(e) => handleJobDetailsColumnFilterChange('po', e.target.value)}
                        style={{
                          width: "100%",
                          padding: "2px 4px",
                          fontSize: "10px",
                          border: "1px solid #ddd",
                          borderRadius: "2px",
                          backgroundColor: "#fff",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  ),
                  selector: (row) => row.po,
                  sortable: true,
                  wrap: true,
                  width: "130px",
                },
                {
                  name: (
                    <div>
                      <div style={{ marginBottom: "4px" }}>Style</div>
                      <input
                        type="text"
                        placeholder="Filter..."
                        value={jobDetailsColumnFilters.Style}
                        onChange={(e) => handleJobDetailsColumnFilterChange('Style', e.target.value)}
                        style={{
                          width: "100%",
                          padding: "2px 4px",
                          fontSize: "10px",
                          border: "1px solid #ddd",
                          borderRadius: "2px",
                          backgroundColor: "#fff",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  ),
                  selector: (row) => row.Style,
                  sortable: true,
                  wrap: true,
                  width: "130px",
                },
                {
                  name: (
                    <div>
                      <div style={{ marginBottom: "4px" }}>Color</div>
                      <input
                        type="text"
                        placeholder="Filter..."
                        value={jobDetailsColumnFilters.color}
                        onChange={(e) => handleJobDetailsColumnFilterChange('color', e.target.value)}
                        style={{
                          width: "100%",
                          padding: "2px 4px",
                          fontSize: "10px",
                          border: "1px solid #ddd",
                          borderRadius: "2px",
                          backgroundColor: "#fff",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  ),
                  selector: (row) => row.color,
                  sortable: true,
                  wrap: true,
                  grow: 1,
                },
                {
                  name: (
                    <div>
                      <div style={{ marginBottom: "4px" }}>Size</div>
                      <input
                        type="text"
                        placeholder="Filter..."
                        value={jobDetailsColumnFilters.sizeName}
                        onChange={(e) => handleJobDetailsColumnFilterChange('sizeName', e.target.value)}
                        style={{
                          width: "100%",
                          padding: "2px 4px",
                          fontSize: "10px",
                          border: "1px solid #ddd",
                          borderRadius: "2px",
                          backgroundColor: "#fff",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  ),
                  selector: (row) => row.sizeName,
                  sortable: true,
                  wrap: true,
                  width: "100px",
                },
                {
                  name: (
                    <div>
                      <div style={{ marginBottom: "4px" }}>Order Qty</div>
                      <input
                        type="text"
                        placeholder="Filter..."
                        value={jobDetailsColumnFilters.qty}
                        onChange={(e) => handleJobDetailsColumnFilterChange('qty', e.target.value)}
                        style={{
                          width: "100%",
                          padding: "2px 4px",
                          fontSize: "10px",
                          border: "1px solid #ddd",
                          borderRadius: "2px",
                          backgroundColor: "#fff",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  ),
                  selector: (row) => row.qty,
                  sortable: true,
                  wrap: true,
                  width: "100px",
                  cell: (row) => (
                    <span
                      style={{
                        display: "inline-block",
                        padding: "3px 7px",
                        borderRadius: "10px",
                        backgroundColor: "#007bff",
                        color: "white",
                        fontSize: "10px",
                        fontWeight: "600",
                        minWidth: "40px",
                        textAlign: "center",
                        boxShadow: "0 1px 2px rgba(0,123,255,0.3)"
                      }}
                    >
                      {row.qty?.toLocaleString() || 0}
                    </span>
                  ),
                },
                {
                  name: (
                    <div>
                      <div style={{ marginBottom: "4px" }}>Extra %</div>
                      <input
                        type="text"
                        placeholder="Filter..."
                        value={jobDetailsColumnFilters.AddQtyPctg}
                        onChange={(e) => handleJobDetailsColumnFilterChange('AddQtyPctg', e.target.value)}
                        style={{
                          width: "100%",
                          padding: "2px 4px",
                          fontSize: "10px",
                          border: "1px solid #ddd",
                          borderRadius: "2px",
                          backgroundColor: "#fff",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  ),
                  selector: (row) => row.AddQtyPctg,
                  sortable: true,
                  wrap: true,
                  width: "100px",
                },
                {
                  name: (
                    <div>
                      <div style={{ marginBottom: "4px" }}>Total Qty %</div>
                      <input
                        type="text"
                        placeholder="Filter..."
                        value={jobDetailsColumnFilters.extqty}
                        onChange={(e) => handleJobDetailsColumnFilterChange('extqty', e.target.value)}
                        style={{
                          width: "100%",
                          padding: "2px 4px",
                          fontSize: "10px",
                          border: "1px solid #ddd",
                          borderRadius: "2px",
                          backgroundColor: "#fff",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  ),
                  selector: (row) => row.extqty,
                  sortable: true,
                  wrap: true,
                  width: "110px",
                  cell: (row) => (
                    <span
                      style={{
                        display: "inline-block",
                        padding: "3px 7px",
                        borderRadius: "10px",
                        backgroundColor: "#6f42c1",
                        color: "white",
                        fontSize: "10px",
                        fontWeight: "600",
                        minWidth: "40px",
                        textAlign: "center",
                        boxShadow: "0 1px 2px rgba(111,66,193,0.3)"
                      }}
                    >
                      {row.extqty?.toLocaleString() || 0}
                    </span>
                  ),
                },
                {
                  name: (
                    <div>
                      <div style={{ marginBottom: "4px" }}>Planned Qty</div>
                      <input
                        type="text"
                        placeholder="Filter..."
                        value={jobDetailsColumnFilters.planned}
                        onChange={(e) => handleJobDetailsColumnFilterChange('planned', e.target.value)}
                        style={{
                          width: "100%",
                          padding: "2px 4px",
                          fontSize: "10px",
                          border: "1px solid #ddd",
                          borderRadius: "2px",
                          backgroundColor: "#fff",
                        }}
                        onClick={(e) => e.stopPropagation()}
                      />
                    </div>
                  ),
                  selector: (row) => row.planned,
                  sortable: true,
                  wrap: true,
                  width: "110px",
                  cell: (row) => (
                    <span
                      style={{
                        display: "inline-block",
                        padding: "3px 7px",
                        borderRadius: "10px",
                        backgroundColor: "#28a745",
                        color: "white",
                        fontSize: "10px",
                        fontWeight: "600",
                        minWidth: "40px",
                        textAlign: "center",
                        boxShadow: "0 1px 2px rgba(40,167,69,0.3)"
                      }}
                    >
                      {row.planned?.toLocaleString() || 0}
                    </span>
                  ),
                },
              ]}
              data={filteredJobDetailsData}
              selectableRows
              selectableRowsHighlight
              fixedHeader
              fixedHeaderScrollHeight="500px"
              onSelectedRowsChange={({ selectedRows }) =>
                setSelectedJobDetails(selectedRows)
              }
              pagination
              paginationPerPage={10}
              paginationComponentOptions={{
                noRowsPerPage: true,
              }}
              customStyles={{
                rows: {
                  style: {
                    minHeight: "36px",
                    fontSize: "11px",
                  },
                },
                headCells: {
                  style: {
                    fontSize: "11px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    backgroundColor: "#f8f9fa",
                    color: "#495057",
                    padding: "8px 6px",
                    borderBottom: "2px solid #dee2e6",
                  },
                },
                cells: {
                  style: {
                    fontSize: "11px",
                    padding: "6px",
                  },
                },
              }}
              noHeader={true}
            />
            
            {/* Column Totals Summary Row - Above Pagination */}
            <div style={{
              display: "grid",
              gridTemplateColumns: "52px 130px 130px 1fr 100px 100px 100px 110px 110px",
              alignItems: "center",
              backgroundColor: "#f1f3f4",
              borderTop: "2px solid #dee2e6",
              borderBottom: "1px solid #dee2e6",
              minHeight: "36px",
              fontSize: "11px",
              fontWeight: "700",
              color: "#495057"
            }}>
              {/* Checkbox Column Space */}
              <div style={{ padding: "6px" }}></div>
              
              {/* PO Column */}
              <div style={{ padding: "6px", textAlign: "center" }}>
                <strong>TOTAL</strong>
              </div>
              
              {/* Style Column */}
              <div style={{ padding: "6px" }}></div>
              
              {/* Color Column */}
              <div style={{ padding: "6px" }}></div>
              
              {/* Size Column */}
              <div style={{ padding: "6px" }}></div>
              
              {/* Order Qty Column */}
              <div style={{ padding: "6px", textAlign: "center" }}>
                <span style={{
                  display: "inline-block",
                  padding: "3px 7px",
                  borderRadius: "10px",
                  backgroundColor: "#007bff",
                  color: "white",
                  fontSize: "10px",
                  fontWeight: "700",
                  minWidth: "40px",
                  textAlign: "center",
                  boxShadow: "0 1px 2px rgba(0,123,255,0.3)"
                }}>
                  {currentJobDetails.reduce((sum, row) => sum + (parseInt(row.qty) || 0), 0).toLocaleString()}
                </span>
              </div>
              
              {/* Extra % Column */}
              <div style={{ padding: "6px" }}></div>
              
              {/* Qty With Extra % Column */}
              <div style={{ padding: "6px", textAlign: "center" }}>
                <span style={{
                  display: "inline-block",
                  padding: "3px 7px",
                  borderRadius: "10px",
                  backgroundColor: "#6f42c1",
                  color: "white",
                  fontSize: "10px",
                  fontWeight: "700",
                  minWidth: "40px",
                  textAlign: "center",
                  boxShadow: "0 1px 2px rgba(111,66,193,0.3)"
                }}>
                  {currentJobDetails.reduce((sum, row) => sum + (parseInt(row.extqty) || 0), 0).toLocaleString()}
                </span>
              </div>
              
              {/* Planned Qty Column */}
              <div style={{ padding: "6px", textAlign: "center" }}>
                <span style={{
                  display: "inline-block",
                  padding: "3px 7px",
                  borderRadius: "10px",
                  backgroundColor: "#28a745",
                  color: "white",
                  fontSize: "10px",
                  fontWeight: "700",
                  minWidth: "40px",
                  textAlign: "center",
                  boxShadow: "0 1px 2px rgba(40,167,69,0.3)"
                }}>
                  {currentJobDetails.reduce((sum, row) => sum + (parseInt(row.planned) || 0), 0).toLocaleString()}
                </span>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer
          style={{ padding: "10px 20px", borderTop: "1px solid #dee2e6" }}
        >
          <Button
            variant="secondary"
            size="sm"
            style={{ fontSize: "12px", padding: "6px 14px" }}
            onClick={handleCloseModal}
          >
            Close
          </Button>
          <Button
            variant="primary"
            size="sm"
            style={{ fontSize: "12px", padding: "6px 14px" }}
            onClick={handleAddSelectedItems}
          >
            Add Selected Items
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Selected Items List Table - Compact Design */}
      {selectedItemsList.length > 0 && (
        <div
          style={{
            backgroundColor: "#fff",
            border: "1px solid #dee2e6",
            borderRadius: "4px",
            overflow: "hidden",
            marginBottom: "15px",
          }}
        >
          {(() => {
            // Get all unique POs from selected items
            const uniquePOs = [
              ...new Set(selectedItemsList.map((item) => item.po)),
            ];

            // Get all unique sizes across selected items only
            const allSizes = [
              ...new Set(
                selectedItemsList
                  .filter(item => selectedPOs.has(item.po) && selectedColors.has(item.color))
                  .map((item) => item.sizeName)
              ),
            ].sort((a, b) => {
              /**
               * SMART SIZE SORTING: Handles multiple size formats intelligently
               * Purpose: Display sizes in logical ascending order regardless of format
               * Supported Formats:
               *   - Numeric sizes: 22, 33, 34, 44 (shoe sizes, waist sizes, etc.)
               *   - Standard clothing: XS, S, M, L, XL, 2XL, 3XL, etc.
               *   - Mixed formats: 22, 33, L, XL (numeric first, then standard)
               * Sorting Priority:
               *   1. Pure numeric: Sorted numerically (22 → 33 → 34)
               *   2. Pure standard: Logical clothing order (S → M → L → XL)
               *   3. Mixed: Numeric sizes before standard sizes
               *   4. Unknown: Alphabetical fallback
               */
              
              // Check if both are numeric sizes (like 22, 34, 44, etc.)
              const numA = parseFloat(a);
              const numB = parseFloat(b);
              
              if (!isNaN(numA) && !isNaN(numB)) {
                return numA - numB; // Numeric sorting: 22, 33, 34, 44
              }
              
              // Check if both are standard clothing sizes
              const sizeOrder = {
                'XS': 1, 'S': 2, 'M': 3, 'L': 4, 'XL': 5, 
                '2XL': 6, '3XL': 7, '4XL': 8, '5XL': 9, '6XL': 10
              };
              
              const orderA = sizeOrder[a?.toUpperCase()];
              const orderB = sizeOrder[b?.toUpperCase()];
              
              if (orderA && orderB) {
                return orderA - orderB; // Standard size sorting: S, M, L, XL, 2XL
              }
              
              // If one is numeric and one is standard, put numeric first
              if (!isNaN(numA) && orderB) return -1;
              if (orderA && !isNaN(numB)) return 1;
              
              // For mixed or unknown sizes, use alphabetical sort
              return a?.localeCompare(b);
            });

            // Get all unique colors across ALL items
            const allColors = [
              ...new Set(selectedItemsList.map((item) => item.color)),
            ];

            // Create matrix: color x size (aggregate quantities from selected items only)
            const matrix = {};
            selectedItemsList.forEach((item) => {
              // Only include items that match selected POs and Colors
              if (selectedPOs.has(item.po) && selectedColors.has(item.color)) {
                if (!matrix[item.color]) {
                  matrix[item.color] = {};
                }
                if (!matrix[item.color][item.sizeName]) {
                  matrix[item.color][item.sizeName] = 0;
                }
                matrix[item.color][item.sizeName] += parseInt(item.qty) || 0;
              }
            });

            return (
              <>
                {/* Header */}
                <div
                  style={{
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    padding: "8px 15px",
                    fontSize: "13px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                  }}
                >
                  Selected Items Summary
                </div>

                {/* PO Checkboxes Section - Compact */}
                <div
                  style={{
                    padding: "8px 12px",
                    backgroundColor: "#f8f9fa",
                    borderBottom: "1px solid #dee2e6",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "600",
                      marginRight: "6px",
                      color: "#495057",
                    }}
                  >
                    PO:
                  </span>
                  {/* Select All PO Checkbox */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: "3px 8px",
                      backgroundColor: "#007bff",
                      color: "#fff",
                      border: "1px solid #007bff",
                      borderRadius: "3px",
                      fontSize: "11px",
                      fontWeight: "600",
                      marginRight: "8px",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedPOs.size === uniquePOs.length && (uniquePOs.length > 0)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          // Select all POs
                          setSelectedPOs(new Set(uniquePOs));
                        } else {
                          // Unselect all POs
                          setSelectedPOs(new Set());
                        }
                      }}
                      style={{
                        marginRight: "6px",
                        width: "14px",
                        height: "14px",
                      }}
                    />
                    <span>All</span>
                  </div>
                  {uniquePOs.map((po, idx) => {
                    // Check if this PO contains any of the selected colors
                    const poItems = selectedItemsList.filter(item => item.po === po);
                    const poColors = [...new Set(poItems.map(item => item.color))];
                    const hasSelectedColor = selectedColors.size > 0 && 
                      poColors.some(color => selectedColors.has(color));
                    
                    return (
                      <div
                        key={idx}
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          padding: "3px 8px",
                          backgroundColor: hasSelectedColor ? "#fff3cd" : "#fff",
                          border: hasSelectedColor ? "2px solid #ffc107" : "1px solid #dee2e6",
                          borderRadius: "3px",
                          fontSize: "11px",
                          boxShadow: hasSelectedColor ? "0 0 5px rgba(255,193,7,0.3)" : "none",
                          transition: "all 0.2s ease",
                        }}
                      >
                        <input
                          type="checkbox"
                          checked={selectedPOs.has(po)}
                          onChange={(e) => {
                            const newSelectedPOs = new Set(selectedPOs);
                            if (e.target.checked) {
                              newSelectedPOs.add(po);
                            } else {
                              newSelectedPOs.delete(po);
                            }
                            setSelectedPOs(newSelectedPOs);
                          }}
                          style={{
                            marginRight: "6px",
                            width: "14px",
                            height: "14px",
                          }}
                        />
                        <span style={{ 
                          fontWeight: hasSelectedColor ? "700" : "600",
                          color: hasSelectedColor ? "#856404" : "#000"
                        }}>
                          {po}
                        </span>
                        {hasSelectedColor && (
                          <span style={{
                            marginLeft: "4px",
                            fontSize: "10px",
                            color: "#856404",
                            fontWeight: "700"
                          }}>
                            ●
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Color Section - Compact */}
                <div
                  style={{
                    padding: "8px 12px",
                    backgroundColor: "#e9ecef",
                    borderBottom: "1px solid #dee2e6",
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "8px",
                    alignItems: "center",
                  }}
                >
                  <span
                    style={{
                      fontSize: "11px",
                      fontWeight: "600",
                      marginRight: "6px",
                      color: "#495057",
                    }}
                  >
                    Color:
                  </span>
                  {/* Select All Color Checkbox */}
                  <div
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      padding: "3px 8px",
                      backgroundColor: "#28a745",
                      color: "#fff",
                      border: "1px solid #28a745",
                      borderRadius: "3px",
                      fontSize: "11px",
                      fontWeight: "600",
                      marginRight: "8px",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={selectedColors.size === allColors.length && (allColors.length > 0)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          // Select all Colors
                          setSelectedColors(new Set(allColors));
                        } else {
                          // Unselect all Colors
                          setSelectedColors(new Set());
                        }
                      }}
                      style={{
                        marginRight: "6px",
                        width: "14px",
                        height: "14px",
                      }}
                    />
                    <span>All</span>
                  </div>
                  {allColors.map((color, idx) => (
                    <span
                      key={idx}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        padding: "3px 8px",
                        backgroundColor: "#fff",
                        border: "1px solid #dee2e6",
                        borderRadius: "3px",
                        fontSize: "11px",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={selectedColors.has(color)}
                        onChange={(e) => {
                          debugger;
                          const newSelectedColors = new Set(selectedColors);
                          if (e.target.checked) {
                            newSelectedColors.add(color);
                          } else {
                            newSelectedColors.delete(color);
                          }
                          setSelectedColors(newSelectedColors);
                          
                          // State will be handled by useEffect watching selectedColors
                        }}
                        style={{
                          marginRight: "6px",
                          width: "14px",
                          height: "14px",
                        }}
                      />
                      <span
                        style={{
                          fontWeight: "600",
                          textTransform: "uppercase",
                        }}
                      >
                        {color}
                      </span>
                    </span>
                  ))}
                </div>

                {/* Matrix Table - Compact */}
                <div style={{ overflowX: "auto" }}>
                  <table
                    className="table table-bordered table-sm"
                    style={{ marginBottom: "0", fontSize: "11px" }}
                  >
                    <thead>
                      <tr style={{ backgroundColor: "#3c8dbc", color: "#fff" }}>
                        <th
                          style={{
                            padding: "6px 8px",
                            textAlign: "center",
                            fontWeight: "600",
                            minWidth: "70px",
                          }}
                        >
                          Size
                        </th>
                        {allSizes.map((size, idx) => (
                          <th
                            key={idx}
                            style={{
                              padding: "6px 8px",
                              textAlign: "center",
                              fontWeight: "600",
                              minWidth: "70px",
                            }}
                          >
                            {size}
                          </th>
                        ))}
                        <th
                          style={{
                            padding: "6px 8px",
                            textAlign: "center",
                            fontWeight: "600",
                            backgroundColor: "#2c7ba6",
                            minWidth: "80px",
                          }}
                        >
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {allColors.filter(color => selectedColors.has(color) && matrix[color]).map((color, colorIdx) => {
                        const rowTotal = allSizes.reduce(
                          (sum, size) => sum + (matrix[color][size] || 0),
                          0
                        );
                        return (
                          <tr key={colorIdx}>
                            <td
                              style={{
                                padding: "6px 8px",
                                fontWeight: "600",
                                backgroundColor: "#f8f9fa",
                                textTransform: "uppercase",
                                fontSize: "11px",
                              }}
                            >
                              {color}
                            </td>
                            {allSizes.map((size, sizeIdx) => (
                              <td
                                key={sizeIdx}
                                style={{
                                  padding: "6px 8px",
                                  textAlign: "center",
                                  backgroundColor: matrix[color][size]
                                    ? "#fff"
                                    : "#f9f9f9",
                                  color: matrix[color][size]
                                    ? "#212529"
                                    : "#adb5bd",
                                  fontSize: "11px",
                                }}
                              >
                                {matrix[color][size]
                                  ? matrix[color][size].toLocaleString()
                                  : "-"}
                              </td>
                            ))}
                            <td
                              style={{
                                padding: "6px 8px",
                                textAlign: "center",
                                fontWeight: "700",
                                backgroundColor: "#e7f3ff",
                                color: "#0066cc",
                                fontSize: "11px",
                              }}
                            >
                              {rowTotal.toLocaleString()}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* Item Details Section - Redesigned Layout */}
      {itemDetailsData.length > 0 && (
        <div data-section="item-details">
          <div
            style={{
              backgroundColor: "#fff",
              border: "1px solid #dee2e6",
              borderRadius: "4px",
              overflow: "hidden",
              marginBottom: "15px",
            }}
          >
            <div
              style={{
                backgroundColor: "#3c8dbc",
                color: "#fff",
                padding: "8px 15px",
                fontSize: "13px",
                fontWeight: "600",
                textTransform: "uppercase",
              }}
            >
              ITEM DETAILS
            </div>
            
            {/* Header Row */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "60px 80px 100px 200px 100px 100px 120px 80px 80px 80px 80px 80px 80px 80px 120px 80px", 
              backgroundColor: "#4a90a4",
              color: "#fff",
              fontSize: "11px",
              fontWeight: "600",
              textAlign: "center",
              padding: "8px 0",
              borderBottom: "1px solid #dee2e6"
            }}>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}></div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Category</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Item</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Description</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Color</div>
              {/* <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Placement</div> */}
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Item Code/PDM</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Cutt. Consump (Pc)</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Mkr Eff(%)</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Cut.Wst(%)</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Cut.Width (Inch)</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Sikg.% (Wash)</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Sikg.% (Stm.)</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>Ratio Total</div>
              <div style={{ padding: "4px", borderRight: "1px solid rgba(255,255,255,0.2)" }}>File Upload</div>
              <div style={{ padding: "4px" }}>File</div>
            </div>

            {/* Data Rows */}
            {filteredItemData.map((item, index) => (
              <div key={item.ItemId || index} style={{ 
                display: "grid", 
                gridTemplateColumns: "60px 80px 100px 200px 100px 100px 120px 80px 80px 80px 80px 80px 80px 80px 120px 80px",
                backgroundColor: index % 2 === 0 ? "#f8f9fa" : "#ffffff",
                borderBottom: "1px solid #dee2e6",
                alignItems: "center",
                minHeight: "45px"
              }}>
                {/* Action Buttons */}
                <div style={{ padding: "2px", display: "flex", flexDirection: "column", gap: "1px" }}>
                  <button
                    style={{
                      backgroundColor: "#28a745",
                      color: "#fff",
                      border: "none",
                      borderRadius: "2px",
                      padding: "2px 4px",
                      fontSize: "9px",
                      fontWeight: "600",
                      cursor: "pointer",
                      width: "100%",
                      height: "16px"
                    }}
                    onClick={() => {
                      // Handle SHOW action
                      console.log("Show item:", item);
                    }}
                  >
                    SHOW
                  </button>
                  <button
                    style={{
                      backgroundColor: "#6c757d",
                      color: "#fff",
                      border: "none",
                      borderRadius: "2px",
                      padding: "2px 4px",
                      fontSize: "9px",
                      fontWeight: "600",
                      cursor: "pointer",
                      width: "100%",
                      height: "16px"
                    }}
                    onClick={() => handleRatioClick(item)}
                  >
                    RATIO
                  </button>
                </div>

                {/* Category */}
                <div style={{ padding: "4px", textAlign: "center", fontSize: "11px", fontWeight: "500" }}>
                  {item.Category}
                </div>

                {/* Item Dropdown */}
                <div style={{ padding: "2px" }}>
                  <select
                    style={{
                      width: "100%",
                      height: "28px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      fontSize: "10px",
                      padding: "2px",
                      backgroundColor: "#fff"
                    }}
                    value={item.ItemName || ""}
                    onChange={(e) => {
                      const newData = [...itemDetailsData];
                      const idx = newData.findIndex((i) => i.ItemId === item.ItemId);
                      if (idx !== -1) {
                        newData[idx].ItemName = e.target.value;
                        setItemDetailsData(newData);
                      }
                    }}
                  >
                    <option value="">SELECT</option>
                    <option value={item.ItemName}>{item.ItemName}</option>
                  </select>
                </div>

                {/* Description */}
                <div style={{ padding: "4px", fontSize: "10px", textAlign: "left", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {item.Remarks || ""}
                </div>

                {/* Color */}
                <div style={{ padding: "4px", textAlign: "center", fontSize: "11px" }}>
                  {item.ColorName || ""}
                </div>

                {/* Placement */}
                {/* <div style={{ padding: "2px" }}>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      fontSize: "10px",
                      padding: "2px 4px",
                      textAlign: "center"
                    }}
                    placeholder=""
                    value={item.placement || ""}
                    onChange={(e) => {
                      const newData = [...itemDetailsData];
                      const idx = newData.findIndex((i) => i.ItemId === item.ItemId);
                      if (idx !== -1) {
                        newData[idx].placement = e.target.value;
                        setItemDetailsData(newData);
                      }
                    }}
                  />
                </div> */}

                {/* Item Code/PDM */}
                <div style={{ padding: "4px", textAlign: "center", fontSize: "11px", fontWeight: "600", color: "#007bff" }}>
                  {item.BItemCode}
                </div>

                {/* Cad Consump */}
                <div style={{ padding: "2px" }}>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      fontSize: "10px",
                      padding: "2px 4px",
                      textAlign: "center"
                    }}
                    value={item.BookingConsumption || 0}
                    min="0"
                    step="0.01"
                    onChange={(e) => {
                      const newData = [...itemDetailsData];
                      const idx = newData.findIndex((i) => i.ItemId === item.ItemId);
                      if (idx !== -1) {
                        newData[idx].BookingConsumption = e.target.value;
                        setItemDetailsData(newData);
                      }
                    }}
                  />
                </div>

                {/* Mkr Eff(%) */}
                <div style={{ padding: "2px" }}>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      fontSize: "10px",
                      padding: "2px 4px",
                      textAlign: "center"
                    }}
                    value={item.markerefficiency || 0}
                    min="0"
                    onChange={(e) => {
                      const newData = [...itemDetailsData];
                      const idx = newData.findIndex((i) => i.ItemId === item.ItemId);
                      if (idx !== -1) {
                        newData[idx].markerefficiency = e.target.value;
                        setItemDetailsData(newData);
                      }
                    }}
                  />
                </div>

                {/* Cut.Wst(%) */}
                <div style={{ padding: "2px" }}>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      fontSize: "10px",
                      padding: "2px 4px",
                      textAlign: "center"
                    }}
                    value={item.cuttingwastage || 0}
                    min="0"
                    onChange={(e) => {
                      const newData = [...itemDetailsData];
                      const idx = newData.findIndex((i) => i.ItemId === item.ItemId);
                      if (idx !== -1) {
                        newData[idx].cuttingwastage = e.target.value;
                        setItemDetailsData(newData);
                      }
                    }}
                  />
                </div>

                {/* Cut.Width (Inch) */}
                <div style={{ padding: "2px" }}>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      fontSize: "10px",
                      padding: "2px 4px",
                      textAlign: "center"
                    }}
                    value={item.cuttingwidth || 0}
                    min="0"
                    onChange={(e) => {
                      const newData = [...itemDetailsData];
                      const idx = newData.findIndex((i) => i.ItemId === item.ItemId);
                      if (idx !== -1) {
                        newData[idx].cuttingwidth = e.target.value;
                        setItemDetailsData(newData);
                      }
                    }}
                  />
                </div>

                {/* Sikg.% (Wash) */}
                <div style={{ padding: "2px" }}>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      fontSize: "10px",
                      padding: "2px 4px",
                      textAlign: "center"
                    }}
                    value={item.singwash || 0}
                    min="0"
                    onChange={(e) => {
                      const newData = [...itemDetailsData];
                      const idx = newData.findIndex((i) => i.ItemId === item.ItemId);
                      if (idx !== -1) {
                        newData[idx].singwash = e.target.value;
                        setItemDetailsData(newData);
                      }
                    }}
                  />
                </div>

                {/* Sikg.% (Stm.) */}
                <div style={{ padding: "2px" }}>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      fontSize: "10px",
                      padding: "2px 4px",
                      textAlign: "center"
                    }}
                    value={item.sikstm || 0}
                    min="0"
                    onChange={(e) => {
                      const newData = [...itemDetailsData];
                      const idx = newData.findIndex((i) => i.ItemId === item.ItemId);
                      if (idx !== -1) {
                        newData[idx].sikstm = e.target.value;
                        setItemDetailsData(newData);
                      }
                    }}
                  />
                </div>

                {/* Ratio Total */}
                <div style={{ padding: "2px" }}>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      fontSize: "10px",
                      padding: "2px 4px",
                      textAlign: "center"
                    }}
                    value={item.totalRatio || 0}
                    min="0"
                    onChange={(e) => {
                      const newData = [...itemDetailsData];
                      const idx = newData.findIndex((i) => i.ItemId === item.ItemId);
                      if (idx !== -1) {
                        newData[idx].totalRatio = e.target.value;
                        setItemDetailsData(newData);
                      }
                    }}
                  />
                </div>

                {/* File Upload */}
                <div style={{ padding: "2px" }}>
                  <input
                    type="file"
                    id={`file-upload-${item.ItemId}`}
                    style={{ display: "none" }}
                    onChange={(e) => {
                      const file = e.target.files[0];
                      if (file) {
                        const newData = [...itemDetailsData];
                        const idx = newData.findIndex((i) => i.ItemId === item.ItemId);
                        if (idx !== -1) {
                          newData[idx].uploadedFile = file;
                          setItemDetailsData(newData);
                        }
                      }
                    }}
                  />
                  <button
                    style={{
                      width: "100%",
                      height: "24px",
                      backgroundColor: "#6c757d",
                      color: "#fff",
                      border: "none",
                      borderRadius: "3px",
                      fontSize: "9px",
                      cursor: "pointer",
                      fontWeight: "500"
                    }}
                    onClick={() => document.getElementById(`file-upload-${item.ItemId}`).click()}
                  >
                    Choose Files
                  </button>
                </div>

                {/* File Status */}
                <div style={{ padding: "4px", textAlign: "center", fontSize: "9px", color: "#6c757d" }}>
                  {item.uploadedFile ? item.uploadedFile.name : "No file chosen"}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Fabric Ratio Details Sections - Multiple Sections Support */}
      {ratioSections.map((section, sectionIndex) => (
        <div key={section.id} style={{
          backgroundColor: "#fff",
          border: "1px solid #dee2e6",
          borderRadius: "4px",
          overflow: "hidden",
          marginBottom: "15px",
        }}>
          {/* Header with Action Buttons */}
          <div style={{
            backgroundColor: "#f8f9fa",
            color: "#495057",
            padding: "10px 15px",
            fontSize: "14px",
            fontWeight: "600",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid #dee2e6"
          }}>
            <span>FABRIC RATIO DETAILS</span>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                style={{
                  backgroundColor: "#dc3545",
                  color: "#fff",
                  border: "none",
                  borderRadius: "3px",
                  padding: "4px 8px",
                  fontSize: "10px",
                  fontWeight: "600",
                  cursor: "pointer"
                }}
                onClick={() => removeRatioSection(section.id)}
              >
                🗑️ REMOVE
              </button>
            </div>
          </div>

          <div style={{ padding: "15px" }}>
            {/* Ratio Header */}
            <div style={{ 
              backgroundColor: "#f8f9fa", 
              padding: "8px 12px", 
              borderRadius: "4px", 
              marginBottom: "15px",
              border: "1px solid #dee2e6",
              fontSize: "13px",
              fontWeight: "600",
              color: "#495057"
            }}>
              Ratio {sectionIndex + 1} () (Regular)
            </div>

            {/* Three Column Layout - Compact Design */}
            <div style={{ 
              display: "grid", 
              gridTemplateColumns: "280px 280px 1fr", 
              gap: "15px",
              alignItems: "start" 
            }}>
              
              {/* Left Column - Item & Marker Details */}
              <div>
                <div style={{ marginBottom: "6px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    Item Name
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      height: "24px",
                      backgroundColor: "#b8e6e1",
                      border: "1px solid #17a2b8",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0c5460"
                    }}
                    value={section.ratioFormData?.itemName || ''}
                    onChange={(e) => handleRatioFormChange(section.id, 'itemName', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: "6px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    Marker No
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      height: "24px",
                      backgroundColor: "#b8e6e1",
                      border: "1px solid #17a2b8",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0c5460"
                    }}
                    value={section.ratioFormData?.markerNo || ''}
                    onChange={(e) => handleRatioFormChange(section.id, 'markerNo', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: "6px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    Lay Qty <span style={{ color: "#dc3545" }}>*</span>
                  </label>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px"
                    }}
                    value={section.ratioFormData?.layQty || 0}
                    onChange={(e) => handleRatioFormChange(section.id, 'layQty', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: "6px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    No of Parts
                  </label>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px"
                    }}
                    value={section.ratioFormData?.noOfParts || 0}
                    onChange={(e) => handleRatioFormChange(section.id, 'noOfParts', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: "6px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    Marker Cons. Pc(Yds)
                  </label>
                  <input
                    type="text"
                    style={{
                      width: "100%",
                      height: "24px",
                      backgroundColor: "#d1ecf1",
                      border: "1px solid #bee5eb",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0c5460"
                    }}
                    value={(section.ratioFormData?.markerConsPc || 0).toFixed(6)}
                    readOnly
                  />
                </div>

                <div style={{ marginBottom: "6px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    Marker Cons. TTL
                  </label>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      backgroundColor: "#d1ecf1",
                      border: "1px solid #bee5eb",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0c5460"
                    }}
                    value={(section.ratioFormData?.markerConsTtl || 0).toFixed(4)}
                    readOnly
                  />
                </div>
              </div>

              {/* Middle Column - Fabric Specifications */}
              <div>
                <div style={{ marginBottom: "6px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    Fabric Width(Inch)
                  </label>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px"
                    }}
                    value={section.ratioFormData?.fabricWidth || 0}
                    onChange={(e) => handleRatioFormChange(section.id, 'fabricWidth', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: "6px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    Cutt.Width(Inch)
                  </label>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px"
                    }}
                    value={section.ratioFormData?.cuttWidth || 0}
                    onChange={(e) => handleRatioFormChange(section.id, 'cuttWidth', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: "6px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    Shrinkage%(Wash)
                  </label>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px"
                    }}
                    value={section.ratioFormData?.shrinkageWash || 0}
                    onChange={(e) => handleRatioFormChange(section.id, 'shrinkageWash', e.target.value)}
                  />
                </div>

                <div style={{ marginBottom: "6px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    Shrinkage%(Steam)
                  </label>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      border: "1px solid #ced4da",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px"
                    }}
                    value={section.ratioFormData?.shrinkageSteam || 0}
                    onChange={(e) => handleRatioFormChange(section.id, 'shrinkageSteam', e.target.value)}
                  />
                </div>
              </div>

              {/* Right Column - Efficiency & Size Matrix */}
              <div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", marginBottom: "8px" }}>
                  <div>
                    <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                      Mkr Lgth(Yds)
                    </label>
                    <input
                      type="number"
                      style={{
                        width: "100%",
                        height: "24px",
                        border: "1px solid #ced4da",
                        borderRadius: "3px",
                        padding: "3px 6px",
                        fontSize: "10px"
                      }}
                      value={section.ratioFormData?.markerLength || 0}
                      onChange={(e) => handleRatioFormChange(section.id, 'markerLength', e.target.value)}
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                      Inch
                    </label>
                    <input
                      type="number"
                      style={{
                        width: "100%",
                        height: "24px",
                        border: "1px solid #ced4da",
                        borderRadius: "3px",
                        padding: "3px 6px",
                        fontSize: "10px"
                      }}
                      value={section.ratioFormData?.markerLengthInch || 0}
                      onChange={(e) => handleRatioFormChange(section.id, 'markerLengthInch', e.target.value)}
                    />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", marginBottom: "8px" }}>
                  <div>
                    <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                      Marker Efficiency(%)
                    </label>
                    <input
                      type="number"
                      style={{
                        width: "100%",
                        height: "24px",
                        border: "1px solid #ced4da",
                        borderRadius: "3px",
                        padding: "3px 6px",
                        fontSize: "10px"
                      }}
                      value={section.ratioFormData?.markerEfficiency || 0}
                      readOnly
                    />
                  </div>
                  <div>
                    <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                      Ratio Total
                    </label>
                    <input
                      type="number"
                      style={{
                        width: "100%",
                        height: "24px",
                        backgroundColor: "#d1ecf1",
                        border: "1px solid #bee5eb",
                        borderRadius: "3px",
                        padding: "3px 6px",
                        fontSize: "10px",
                        fontWeight: "600",
                        color: "#0c5460"
                      }}
                      value={section.ratioFormData?.ratioTotal || 0}
                      readOnly
                    />
                  </div>
                </div>

                <div style={{ marginBottom: "8px" }}>
                  <label style={{ fontSize: "10px", fontWeight: "500", color: "#495057", display: "block", marginBottom: "2px" }}>
                    Total Qty(PC)
                  </label>
                  <input
                    type="number"
                    style={{
                      width: "100%",
                      height: "24px",
                      backgroundColor: "#d1ecf1",
                      border: "1px solid #bee5eb",
                      borderRadius: "3px",
                      padding: "3px 6px",
                      fontSize: "10px",
                      fontWeight: "600",
                      color: "#0c5460"
                    }}
                    value={section.ratioFormData?.totalQty || 0}
                    readOnly
                  />
                </div>

                {/* Size Matrix Table - Compact */}
                <div style={{ border: "1px solid #4a90a4", borderRadius: "3px", overflow: "hidden" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "9px" }}>
                    <thead>
                      <tr style={{ backgroundColor: "#4a90a4", color: "#fff" }}>
                        <th style={{ padding: "4px", textAlign: "center", fontWeight: "600", fontSize: "9px", borderRight: "1px solid rgba(255,255,255,0.3)" }}>Size</th>
                        {section.sizeMatrix.sizes.map((size, index) => (
                          <th key={index} style={{ 
                            padding: "4px", 
                            textAlign: "center", 
                            fontWeight: "600", 
                            fontSize: "9px",
                            borderRight: index < section.sizeMatrix.sizes.length - 1 ? "1px solid rgba(255,255,255,0.3)" : "none",
                            minWidth: "45px"
                          }}>
                            {size}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ backgroundColor: "#f8f9fa" }}>
                        <td style={{ padding: "3px 4px", fontWeight: "600", backgroundColor: "#4a90a4", color: "#fff", fontSize: "9px", textAlign: "center" }}>Ratio</td>
                        {section.sizeMatrix.ratios.map((ratio, index) => (
                          <td key={`ratio-${section.id}-${index}`} style={{ padding: "1px", textAlign: "center", borderRight: index < section.sizeMatrix.ratios.length - 1 ? "1px solid #dee2e6" : "none" }}>
                            {index < section.sizeMatrix.ratios.length - 1 ? (
                              <input
                                key={`ratio-input-${section.id}-${index}`}
                                type="number"
                                style={{
                                  width: "100%",
                                  height: "18px",
                                  border: "1px solid #ced4da",
                                  borderRadius: "2px",
                                  textAlign: "center",
                                  fontSize: "8px",
                                  padding: "1px 2px"
                                }}
                                value={ratio || 0}
                                onChange={(e) => handleSizeMatrixChange(section.id, index, 'ratios', e.target.value)}
                              />
                            ) : (
                              <span style={{ fontWeight: "600", color: "#0066cc", fontSize: "8px" }}>{ratio}</span>
                            )}
                          </td>
                        ))}
                      </tr>
                      <tr style={{ backgroundColor: "#fff" }}>
                        <td style={{ padding: "3px 4px", fontWeight: "600", backgroundColor: "#4a90a4", color: "#fff", fontSize: "9px", textAlign: "center" }}>Qty</td>
                        {section.sizeMatrix.quantities.map((qty, index) => (
                          <td key={index} style={{ 
                            padding: "3px", 
                            textAlign: "center", 
                            fontWeight: "500", 
                            fontSize: "8px", 
                            color: index === section.sizeMatrix.quantities.length - 1 ? "#0066cc" : "#495057",
                            borderRight: index < section.sizeMatrix.quantities.length - 1 ? "1px solid #dee2e6" : "none"
                          }}>
                            {qty}
                          </td>
                        ))}
                      </tr>
                      <tr style={{ backgroundColor: "#f8f9fa" }}>
                        <td style={{ padding: "3px 4px", fontWeight: "600", backgroundColor: "#4a90a4", color: "#fff", fontSize: "9px", textAlign: "center" }}>Balance</td>
                        {section.sizeMatrix.balances.map((balance, index) => (
                          <td key={index} style={{ padding: "1px", textAlign: "center", borderRight: index < section.sizeMatrix.balances.length - 1 ? "1px solid #dee2e6" : "none" }}>
                            <input
                              type="number"
                              style={{
                                width: "100%",
                                height: "18px",
                                border: "1px solid #ced4da",
                                borderRadius: "2px",
                                textAlign: "center",
                                fontSize: "8px",
                                padding: "1px 2px",
                                backgroundColor: index === section.sizeMatrix.balances.length - 1 ? "#d1ecf1" : "#fff"
                              }}
                              value={balance}
                              onChange={(e) => handleSizeMatrixChange(section.id, index, 'balances', e.target.value)}
                            />
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Submit Button Section - Compact */}
      {selectedItemsList.length > 0 && (
        <div
          style={{
            display: "flex",
            justifyContent: "flex-end",
            marginTop: "15px",
            marginBottom: "15px",
          }}
        >
          <button
            style={{
              borderRadius: "3px",
              padding: "8px 20px",
              fontSize: "13px",
              fontWeight: "500",
            }}
            className="btn btn-primary"
            onClick={() => {
              setIsSubmitDisable(true);
              handleSubmitMaster();
            }}
          >
            <i className="fa fa-floppy-o"></i> Submit
          </button>
        </div>
      )}

      {data.length > 0 ? (
        <div className="card">
          <div
            className="card-body"
            style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
          >
            {/* <MaterialTable
        title="Mahedi Test"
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
            position: "sticky",
            // height: 10,
            // width: "10%",
            position: "sticky",
            top: "0",
            backgroundColor: "#066791",
            color: "#fff",
            fontSize: "12px",
            fontWeight: "bold",
            textTransform: "Uppercase",
            padding: "5px",
            textAlign: "center",
            zIndex: 1000,
          },
          cellStyle: {
            color: "black",
            height: "10px",
            // width: "10%",
            // padding: "2px",
            padding: "0px 4px",
            textAlign: "center",
          },
          rowStyle: {
            fontSize: "13px",
            border: "none",
            height: "10px",
           // width: "10%",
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
          tableCellStyle: {
            padding: "4px",
            position: "sticky",
            top: 20,
            background: "#f5f5f5",
            zIndex: 999,
          },
          filterCellStyle: {
            position: "sticky",
            top: 20,
            backgroundColor: "#f5f5f5",
            zIndex: 999,
            textAlign: "center",
            padding: "2px",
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
      /> */}
            {/* <div className="form-row">
              <div className="form-group col-md-12">
                <div className="form-row justify-content-end">
                  <div className="pull-right">
                    <button
                      style={{ borderRadius: "4px" }}
                      className="btn btn-primary"
                      onClick={() => {
                        setIsSubmitDisable(true);
                        handleSubmitMaster();
                      }}
                      // disabled={isSubmitDisable}
                    >
                      <i className="fa fa-floppy-o "></i> Submit
                    </button>
                  </div>
                </div>
              </div>
            </div> */}
          </div>
        </div>
      ) : (
        <div
          hidden={sizeOption.length == 0}
          style={{
            fontSize: "14",
            fontWeight: "bold",
            textAlign: "center",
            color: "red",
          }}
        >
          <p>No Item Found for Consumption</p>
        </div>
      )}

      <div className="form-row">
        {sizeRatioVersion.length > 0 && (
          <div
            className="form-group d-flex w-100"
            style={{ overflowX: "auto" }}
          >
            <table
              border="1"
              cellPadding="5"
              style={{
                borderCollapse: "collapse",
                width: "100%",
                fontSize: "14px",
              }}
            >
              <thead>
                <tr style={{ height: "30px" }}>
                  <th
                    style={{
                      fontSize: "16px",
                      fontWeight: "bold",
                      backgroundColor: "#88a9e191",
                      textAlign: "center",
                    }}
                    colSpan={totalCols}
                  >
                    Size Ratio Groups
                  </th>
                </tr>
              </thead>

              <tbody>
                {versions.map((version) => {
                  const items = groups[version];
                  return (
                    <React.Fragment key={version}>
                      <tr>
                        <th
                          style={{
                            fontSize: "14px",
                            fontWeight: "bold",
                            backgroundColor: "#d6e4f0",
                            textAlign: "center",
                          }}
                          colSpan={totalCols}
                        >
                          Ratio Group - {version}
                        </th>
                      </tr>

                      <td
                        style={{
                          verticalAlign: "top",
                          width: "15%",
                          border: "1px solid #ccc",
                        }}
                      >
                        <table className="common-table">
                          <tbody>
                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      padding: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Item Name:
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      padding: "3px",
                                      fontWeight: "bold",
                                      background: "#87CEEB",
                                    }}
                                  >
                                    {items[0]?.item}
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      padding: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Marker No:
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      paddingLeft: "3px",
                                      fontWeight: "bold",
                                      background: "#87CEEB",
                                    }}
                                  >
                                    {items[0]?.version}
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      paddingTop: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Lay Qty{" "}
                                    <span style={{ color: "red" }}>*</span>
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      paddingLeft: "5px",
                                      fontWeight: "bold",
                                    }}
                                  >
                                    <input
                                      // type="text"
                                      // value={items[0]?.layqty}
                                      // readOnly
                                      type="number"
                                      defaultValue={items[0]?.layqty}
                                      onChange={(e) => {
                                        const newValue = Number(e.target.value);

                                        const updatedSizeRatioVersion =
                                          sizeRatioVersion.map((item) =>
                                            item.version == version
                                              ? { ...item, layqty: newValue }
                                              : item
                                          );
                                        const updated =
                                          recalculateRunningBalances(
                                            updatedSizeRatioVersion
                                          );
                                        setSizeRatioVersion(updated);
                                      }}
                                      style={{
                                        width: "100%",
                                        height: "25px",
                                        boxSizing: "border-box",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px",
                                      }}
                                    />
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr style={{ height: "25px" }}>
  <td
    style={{
      padding: 0,
      border: "1px solid #bbadadff",
      borderRadius: "2px",
      marginBottom: "2px",
    }}
  >
    <div style={{ display: "flex", width: "100%" }}>
      <div
        style={{
          paddingTop: "3px",
          fontWeight: "bold",
          background: "#e9ecef",
          whiteSpace: "nowrap",
        }}
      >
        Lay Qty <span style={{ color: "red" }}>*</span>
      </div>

      <div style={{ flex: 1, paddingLeft: "5px", fontWeight: "bold" }}>
        <input
          type="number"
          defaultValue={items[0]?.layqty}
          onChange={(e) => {
            debugger
            const newValue = Number(e.target.value);

            // 🔹 Copy the main array
            const updatedSizeRatioVersion = [...sizeRatioVersion];

            // 🔹 Find the target version object
            const versionIndex = updatedSizeRatioVersion.findIndex(
              (v) => v.version == version
            );

            if (versionIndex != -1) {
              // 🔹 Copy that version’s data
              const updatedVersion = { ...updatedSizeRatioVersion[versionIndex] };

              // 🔹 Update layqty for all items in this version
              const updatedItems = updatedVersion.items.map((item) => ({
                ...item,
                layqty: newValue,
              }));

              // 🔹 Replace items back into version
              updatedVersion.items = updatedItems;

              // 🔹 Put it back into the main array
              updatedSizeRatioVersion[versionIndex] = updatedVersion;

              // 🔹 Recalculate using the entire structure
              const recalculated = recalculateRunningBalances(updatedSizeRatioVersion);

              // 🔹 Update state
              setSizeRatioVersion(recalculated);
            }
          }}
          style={{
            width: "100%",
            height: "25px",
            boxSizing: "border-box",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />
      </div>
    </div>
  </td>
</tr>

                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      paddingTop: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    No of Parts
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      paddingLeft: "5px",
                                      fontWeight: "bold",
                                    }}
                                  >
                                    <input
                                      type="number"
                                      defaultValue={items[0]?.numberofparts}
                                      // onChange={(e)=>{
                                      //   items[0].numberofparts = e.target.value;
                                      //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])

                                      // }}
                                      onChange={(e) => {
                                        setShowUpdateButton(true);
                                        setSizeRatioVersionNewShow(false);
                                        const newValue = Number(e.target.value);

                                        const updatedSizeRatioVersion =
                                          sizeRatioVersion.map((item) =>
                                            item.version == version
                                              ? {
                                                  ...item,
                                                  numberofparts: newValue,
                                                }
                                              : item
                                          );
                                        setSizeRatioVersion(
                                          updatedSizeRatioVersion
                                        );
                                      }}
                                      style={{
                                        width: "100%",
                                        height: "25px",
                                        boxSizing: "border-box",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px",
                                      }}
                                    />
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      padding: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Marker Cons. Pc
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      padding: "3px",
                                      fontWeight: "bold",
                                      background: "#87CEEB",
                                    }}
                                  >
                                    {items[0]?.markerconspcs}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>

                      <td
                        style={{
                          verticalAlign: "top",
                          width: "15%",
                          border: "1px solid #ccc",
                        }}
                      >
                        <table className="common-table">
                          <tbody>
                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      paddingTop: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Fabric Width{" "}
                                    <span style={{ color: "#db7948c9" }}>
                                      (Inch)
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      paddingLeft: "5px",
                                      fontWeight: "bold",
                                    }}
                                  >
                                    <input
                                      // type="text"
                                      // value= {items[0]?.fabricwidth}
                                      // readOnly
                                      type="number"
                                      defaultValue={items[0]?.fabricwidth}
                                      // onChange={(e)=>{
                                      //   items[0].fabricwidth = e.target.value;
                                      //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])

                                      // }}
                                      onChange={(e) => {
                                        setShowUpdateButton(true);
                                        setSizeRatioVersionNewShow(false);
                                        const newValue = Number(e.target.value);

                                        const updatedSizeRatioVersion =
                                          sizeRatioVersion.map((item) =>
                                            item.version == version
                                              ? {
                                                  ...item,
                                                  fabricwidth: newValue,
                                                }
                                              : item
                                          );
                                        setSizeRatioVersion(
                                          updatedSizeRatioVersion
                                        );
                                      }}
                                      style={{
                                        width: "100%",
                                        height: "25px",
                                        boxSizing: "border-box",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px",
                                      }}
                                    />
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      padding: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Cutt.Width{" "}
                                    <span style={{ color: "#db7948c9" }}>
                                      (Inch)
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      fontWeight: "bold",
                                    }}
                                  >
                                    <input
                                      // type="text"
                                      // value= {items[0]?.cuttingwidth}
                                      // readOnly
                                      type="number"
                                      defaultValue={items[0]?.cuttingwidth}
                                      // onChange={(e)=>{
                                      //   items[0].cuttingwidth = e.target.value;
                                      //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])

                                      // }}
                                      onChange={(e) => {
                                        setShowUpdateButton(true);
                                        setSizeRatioVersionNewShow(false);
                                        const newValue = Number(e.target.value);

                                        const updatedSizeRatioVersion =
                                          sizeRatioVersion.map((item) =>
                                            item.version == version
                                              ? {
                                                  ...item,
                                                  cuttingwidth: newValue,
                                                }
                                              : item
                                          );
                                        setSizeRatioVersion(
                                          updatedSizeRatioVersion
                                        );
                                      }}
                                      style={{
                                        width: "100%",
                                        height: "25px",
                                        boxSizing: "border-box",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px",
                                      }}
                                    />
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      paddingTop: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Shrinkage{" "}
                                    <span style={{ color: "#db7948c9" }}>
                                      %(Wash)
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      paddingLeft: "5px",
                                      fontWeight: "bold",
                                    }}
                                  >
                                    <input
                                      type="number"
                                      // value= {items[0]?.shrinkagewashper}
                                      // readOnly
                                      defaultValue={items[0]?.shrinkagewashper}
                                      // onChange={(e)=>{
                                      //   items[0].shrinkagewashper = e.target.value;
                                      //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])

                                      // }}
                                      onChange={(e) => {
                                        setShowUpdateButton(true);
                                        setSizeRatioVersionNewShow(false);
                                        const newValue = Number(e.target.value);

                                        const updatedSizeRatioVersion =
                                          sizeRatioVersion.map((item) =>
                                            item.version == version
                                              ? {
                                                  ...item,
                                                  shrinkagewashper: newValue,
                                                }
                                              : item
                                          );
                                        setSizeRatioVersion(
                                          updatedSizeRatioVersion
                                        );
                                      }}
                                      style={{
                                        width: "100%",
                                        height: "25px",
                                        boxSizing: "border-box",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px",
                                      }}
                                    />
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      paddingTop: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Shrinkage
                                    <span style={{ color: "#db7948c9" }}>
                                      %(Steam)
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      paddingLeft: "5px",
                                      flex: 1,
                                      fontWeight: "bold",
                                    }}
                                  >
                                    <input
                                      type="number"
                                      // value= {items[0]?.shrinkagesteamper}
                                      defaultValue={items[0]?.shrinkagesteamper}
                                      // onChange={(e)=>{
                                      //   items[0].shrinkagesteamper = e.target.value;
                                      //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])

                                      // }}
                                      onChange={(e) => {
                                        setShowUpdateButton(true);
                                        setSizeRatioVersionNewShow(false);
                                        const newValue = Number(e.target.value);

                                        const updatedSizeRatioVersion =
                                          sizeRatioVersion.map((item) =>
                                            item.version == version
                                              ? {
                                                  ...item,
                                                  shrinkagesteamper: newValue,
                                                }
                                              : item
                                          );
                                        setSizeRatioVersion(
                                          updatedSizeRatioVersion
                                        );
                                      }}
                                      style={{
                                        width: "100%",
                                        height: "25px",
                                        boxSizing: "border-box",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px",
                                      }}
                                    />
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      paddingTop: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Marker Cons. TTL{" "}
                                    <span style={{ color: "#db7948c9" }}>
                                      (Yds)
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      paddingTop: "3px",
                                      paddingLeft: "5px",
                                      fontWeight: "bold",
                                      background: "#87CEEB",
                                    }}
                                  >
                                    {/* {items[0]?.markerconsttl} */}

                                    {(
                                      parseFloat(
                                        items.reduce(
                                          (sum, it) =>
                                            sum + (Number(it.sizeqty) || 0),
                                          0
                                        ) +
                                          (items[0]?.version == maxVersion
                                            ? items.reduce(
                                                (sum, it) =>
                                                  sum + it.sizeBalance,
                                                0
                                              )
                                            : 0)
                                      ) *
                                      (items[0]?.ratiototal > 0
                                        ? parseFloat(
                                            (items[0]?.markerlengthyds +
                                              items[0]?.markerlengthinch / 36) /
                                              items[0]?.ratiototal
                                          ).toFixed(6)
                                        : 0)
                                    ).toFixed(5)}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>

                      <td
                        style={{
                          verticalAlign: "top",
                          width: "15%",
                          border: "1px solid #ccc",
                        }}
                      >
                        <table className="common-table">
                          <tbody>
                            <tr style={{ height: "25px" }}>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      paddingTop: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Mkr Lgth
                                    <span style={{ color: "#db7948c9" }}>
                                      (Yds)
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      padding: "2px",
                                      fontWeight: "bold",
                                    }}
                                  >
                                    <input
                                      type="number"
                                      defaultValue={items[0]?.markerlengthyds}
                                      // readOnly
                                      onChange={(e) => {
                                        // items[0].markerlengthyds = e.target.value;
                                        // setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])

                                        items[0].markerlengthyds =
                                          e.target.value;
                                        const updated =
                                          recalculateRunningBalances(
                                            sizeRatioVersion
                                          );
                                        setSizeRatioVersion(updated);
                                      }}
                                      style={{
                                        width: "100%",
                                        height: "25px",
                                        boxSizing: "border-box",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px",
                                      }}
                                    />
                                  </div>
                                  <div
                                    style={{
                                      paddingTop: "3px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Inch
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      padding: "2px",
                                      fontWeight: "bold",
                                    }}
                                  >
                                    <input
                                      type="number"
                                      defaultValue={items[0]?.markerlengthinch}
                                      onChange={(e) => {
                                        // items[0].markerlengthinch = e.target.value;
                                        // setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])
                                        items[0].markerlengthinch =
                                          e.target.value;
                                        const updated =
                                          recalculateRunningBalances(
                                            sizeRatioVersion
                                          );
                                        setSizeRatioVersion(updated);
                                      }}
                                      // readOnly
                                      style={{
                                        width: "100%",
                                        height: "25px",
                                        boxSizing: "border-box",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px",
                                      }}
                                    />
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      padding: "6px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Marker Efficiency
                                    <span style={{ color: "#db7948c9" }}>
                                      (%)
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      padding: "2px",
                                      fontWeight: "bold",
                                    }}
                                  >
                                    <input
                                      type="number"
                                      defaultValue={items[0]?.markereffiper}
                                      // onChange={(e)=>{
                                      //   items[0].markereffiper = e.target.value;
                                      //   setSizeRatioVersion((sizeRatioVersion)=>[...sizeRatioVersion])

                                      // }}
                                      onChange={(e) => {
                                        setShowUpdateButton(true);
                                        setSizeRatioVersionNewShow(false);
                                        const newValue = Number(e.target.value);

                                        const updatedSizeRatioVersion =
                                          sizeRatioVersion.map((item) =>
                                            item.version == version
                                              ? {
                                                  ...item,
                                                  markereffiper: newValue,
                                                }
                                              : item
                                          );
                                        setSizeRatioVersion(
                                          updatedSizeRatioVersion
                                        );
                                      }}
                                      // readOnly
                                      style={{
                                        width: "100%",
                                        height: "30px",
                                        boxSizing: "border-box",
                                        border: "1px solid #ccc",
                                        borderRadius: "4px",
                                      }}
                                    />
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      padding: "6px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Ratio Total
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      padding: "6px",
                                      fontWeight: "bold",
                                      background: "#87CEEB",
                                    }}
                                  >
                                    {" "}
                                    {items[0]?.ratiototal}
                                  </div>
                                </div>
                              </td>
                            </tr>

                            <tr>
                              <td
                                style={{
                                  padding: 0,
                                  border: "1px solid #bbadadff",
                                  borderRadius: "2px",
                                  marginBottom: "2px",
                                }}
                              >
                                <div style={{ display: "flex", width: "100%" }}>
                                  <div
                                    style={{
                                      padding: "6px",
                                      fontWeight: "bold",
                                      background: "#e9ecef",
                                      whiteSpace: "nowrap",
                                    }}
                                  >
                                    Total Qty{" "}
                                    <span style={{ color: "#db7948c9" }}>
                                      (PC)
                                    </span>
                                  </div>
                                  <div
                                    style={{
                                      flex: 1,
                                      padding: "6px",
                                      fontWeight: "bold",
                                      background: "#87CEEB",
                                    }}
                                  >
                                    {items[0]?.totalqtypcs +
                                      (items[0]?.version == maxVersion
                                        ? items.reduce(
                                            (sum, it) =>
                                              sum +
                                              (it.sizeBalance < 0
                                                ? 0
                                                : it.sizeBalance),
                                            0
                                          )
                                        : 0)}

                                    {/* {items[0]?.totalqtypcs} */}
                                  </div>
                                </div>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>

                      <td
                        style={{
                          verticalAlign: "top",
                          width: "70%",
                          border: "1px solid #ccc",
                        }}
                      >
                        <table className="size-table">
                          <thead>
                            <tr>
                              <th
                                className="size-title"
                                colSpan={items.length + 2}
                              >
                                Size Ratio
                              </th>
                            </tr>
                            <tr style={{ height: "25px", padding: "1px" }}>
                              <th className="st-left">Size</th>
                              {items.map((it, i) => (
                                <th key={i} className="st-center">
                                  {it.size}
                                </th>
                              ))}
                              <th className="st-right">Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr style={{ height: "20px" }}>
                              <td
                                className="row-label"
                                style={{
                                  padding: "1px",
                                  lineHeight: "1",
                                  fontSize: "12px",
                                }}
                              >
                                Remaining Qty
                              </td>
                              {items.map((it, idx) => (
                                <td
                                  key={idx}
                                  style={{
                                    padding: "1px",
                                    fontSize: "12px",
                                    lineHeight: "1",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {it.runningbalance < 0
                                    ? 0
                                    : it.runningbalance}
                                </td>
                              ))}
                              <td
                                className="total-cell blue"
                                style={{
                                  padding: "1px",
                                  lineHeight: "1",
                                  fontSize: "12px",
                                  fontWeight: "bold",
                                }}
                              >
                                {items.reduce(
                                  (sum, it) =>
                                    sum +
                                    (it.runningbalance < 0
                                      ? 0
                                      : it.runningbalance),
                                  0
                                )}
                              </td>
                            </tr>

                            <tr style={{ height: "20px" }}>
                              <td
                                className="row-label"
                                style={{
                                  padding: "1px",
                                  lineHeight: "1",
                                  fontSize: "12px",
                                }}
                              >
                                Ratio
                              </td>
                              {items.map((it, idx) => (
                                <td key={idx} style={{ padding: "1px" }}>
                                  <input
                                    type="number"
                                    //  value={it.ratio ?? ""}
                                    // onChange={(e) => {
                                    //   const updated = [...sizeRatioVersion];
                                    //   updated[idx].ratio = e.target.value;
                                    //   setSizeRatioOption(updated);
                                    // }}
                                    defaultValue={it.ratio ?? ""}
                                    // onChange={(e)=>{
                                    //   const updated = [...sizeRatioVersion];
                                    //   updated[idx].ratio = e.target.value;
                                    //   setSizeRatioOption(updated);
                                    // }}
                                    onChange={(e) => {
                                      // debugger
                                      //  if((e.target.value * items[0]?.layqty||0)<= (it.runningbalance<0?0: (it.runningbalance+1))){
                                      // const updated = [...sizeRatioVersion];
                                      // updated[idx].ratio = e.target.value;
                                      // updated[idx].sizeqty = (e.target.value * items[0]?.layqty||0) ;
                                      // updated[idx].sizeBalance = (it.runningbalance - updated[idx].sizeqty) ;
                                      // updated[0].ratiototal  = items.reduce(
                                      //   (sum, it) => sum + (Number(it.ratio) || 0),
                                      //   0
                                      // );
                                      // updated[0].totalqtypcs  = items.reduce(
                                      //   (sum, it) => sum + (Number(it.sizeqty) || 0),
                                      //   0
                                      // );
                                      //  updated[0].totalbalance = items.reduce(
                                      //   (sum, it) => sum + (Number(it.sizeBalance) || 0),
                                      //   0
                                      // )

                                      // setSizeRatioVersion(updated);
                                      // }else{
                                      //   toast.error("Quantity cannot be greater than Balance");
                                      //   const updated = [...sizeRatioVersion];
                                      //    updated[idx].ratio = e.target.value;
                                      //   updated[idx].sizeqty = 0;
                                      //   updated[idx].ratiototal = 0;
                                      //   updated[idx].totalqtypcs = 0;
                                      //   updated[idx].totalbalance = 0;
                                      //   updated[idx].sizeBalance = items.reduce(
                                      //   (sum, it) => sum + (Number(it.qty) || 0),
                                      //   0
                                      // );
                                      //   setSizeRatioVersion(updated);
                                      // }
                                      const newValue = e.target.value;
                                      items[idx].ratio = newValue; // or layqty depending on field
                                      const updated =
                                        recalculateRunningBalances(
                                          sizeRatioVersion
                                        );
                                      setSizeRatioVersion(updated);
                                    }}
                                    className="small-input"
                                    style={{
                                      padding: "1px",
                                      margin: "0",
                                      height: "18px",
                                      lineHeight: "1",
                                      fontSize: "12px",
                                      boxSizing: "border-box",
                                    }}
                                  />
                                </td>
                              ))}
                              <td
                                className="total-cell"
                                style={{
                                  padding: "1px",
                                  lineHeight: "1",
                                  fontSize: "12px",
                                  fontWeight: "bold",
                                }}
                              >
                                {items[0].ratiototal}
                              </td>
                            </tr>

                            <tr style={{ height: "20px" }}>
                              <td
                                className="row-label"
                                style={{
                                  padding: "1px",
                                  lineHeight: "1",
                                  fontSize: "12px",
                                }}
                              >
                                Taken Qty
                              </td>
                              {items.map((it, idx) => (
                                <td
                                  key={idx}
                                  style={{
                                    padding: "1px",
                                    fontSize: "12px",
                                    lineHeight: "1",
                                    fontWeight: "bold",
                                    backgroundColor:
                                      it.sizeqty == 0 && it.ratio > 0
                                        ? "red"
                                        : "transparent",
                                    color:
                                      it.sizeqty == 0 && it.ratio > 0
                                        ? "white"
                                        : "",
                                    textAlign: "center",
                                  }}

                                  // style={{ padding: "1px", fontSize: "12px", lineHeight: "1", fontWeight:"bold" }}
                                >
                                  {it.sizeqty}
                                  {/* {((parseInt(it.ratio||0) * parseInt(items[0]?.layqty)||0)<=(it.runningbalance<0?0: (it.runningbalance+1))?(parseInt(it.ratio||0) * parseInt(items[0]?.layqty)||0):0)} */}
                                </td>
                              ))}
                              <td
                                className="total-cell blue"
                                style={{
                                  padding: "1px",
                                  lineHeight: "1",
                                  fontSize: "12px",
                                  fontWeight: "bold",
                                }}
                              >
                                {items[0].totalqtypcs}
                              </td>
                            </tr>

                            <tr style={{ height: "20px" }}>
                              <td
                                className="row-label"
                                style={{
                                  padding: "1px",
                                  lineHeight: "1",
                                  fontSize: "12px",
                                }}
                              >
                                Balance
                              </td>
                              {items.map((it, idx) => (
                                <td
                                  key={idx}
                                  className="balance-cell"
                                  style={{
                                    padding: "1px",
                                    fontSize: "12px",
                                    lineHeight: "1",
                                    fontWeight: "bold",
                                  }}
                                >
                                  {/* {it.sizeBalance} */}
                                  {it.runningbalance -
                                    ((parseInt(it.ratio || 0) *
                                      parseInt(items[0]?.layqty) || 0) <=
                                    (it.runningbalance < 0
                                      ? 0
                                      : it.runningbalance + 1)
                                      ? parseInt(it.ratio || 0) *
                                          parseInt(items[0]?.layqty) || 0
                                      : 0)}
                                </td>
                              ))}
                              <td
                                className="total-cell"
                                style={{
                                  padding: "1px",
                                  lineHeight: "1",
                                  fontSize: "12px",
                                  backgroundColor: "#d7bb6e",
                                  fontWeight: "bold",
                                }}
                              >
                                {/* {items[0].totalqtypcs} */}
                                {items.reduce(
                                  (sum, it) =>
                                    sum +
                                    (it.sizeBalance < 0 ? 0 : it.sizeBalance),
                                  0
                                )}
                              </td>
                            </tr>

                            <tr style={{ height: "20px" }}>
                              <td
                                className="row-label"
                                style={{
                                  padding: "1px",
                                  lineHeight: "1",
                                  fontSize: "12px",
                                }}
                              >
                                Comments
                              </td>
                              <td
                                colSpan={items.length}
                                style={{ padding: "1px" }}
                              >
                                <input
                                  type="text"
                                  className="small-input"
                                  style={{
                                    width: "100%",
                                    height: "25px",
                                    boxSizing: "border-box",
                                    border: "1px solid #ccc",
                                    borderRadius: "4px",
                                  }}
                                  placeholder="Enter Comments"
                                  value={items[0].comments}
                                  // onChange={(e) => {
                                  //   const updated = sizeRatioOption.map((item) => ({
                                  //     ...item,
                                  //     comments: e.target.value,
                                  //   }));
                                  //   setSizeRatioOption(updated);
                                  // }}
                                />
                              </td>
                              <td style={{ padding: "1px" }}>
                                <button
                                  type="button"
                                  className="btn btn-sm btn-danger w-100"
                                  style={{
                                    height: "20px",
                                    lineHeight: "1",
                                    fontSize: "14px",
                                    padding: "0",
                                  }}
                                  onClick={() => deleteDetailsData(items)}
                                >
                                  Remove
                                </button>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </td>
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

     <div>
        {sizeRatioVersionNew.length > 0 && (
          <table
            style={{
              borderCollapse: "collapse",
              width: "100%",
              fontSize: "14px",
            }}
          >
            <tbody>
              <tr>
                <td
                  style={{
                    verticalAlign: "top",
                    width: "15%",
                    border: "1px solid #ccc",
                  }}
                >
                  <table className="common-table">
                    <tbody>
                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                padding: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Item Name:
                            </div>
                            <div
                              style={{
                                flex: 1,
                                padding: "3px",
                                fontWeight: "bold",
                                background: "#87CEEB",
                              }}
                            >
                              {sizeRatioVersionNew[0].item}
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                padding: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Marker No:
                            </div>
                            <div
                              style={{
                                flex: 1,
                                paddingLeft: "3px",
                                fontWeight: "bold",
                                background: "#87CEEB",
                              }}
                            >
                              {sizeRatioVersionNew[0].version}
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                paddingTop: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Lay Qty <span style={{ color: "red" }}>*</span>
                            </div>
                            <div
                              style={{
                                flex: 1,
                                paddingLeft: "5px",
                                fontWeight: "bold",
                              }}
                            >
                              <input
                                type="number"
                                defaultValue={sizeRatioVersionNew[0]?.layqty}
                                onChange={(e) => {
                                  debugger;
                                  const updated = [...sizeRatioVersionNew];
                                  updated[0].layqty = parseInt(e.target.value);
                                  setSizeRatioVersionNew(updated);
                                }}
                                style={{
                                  width: "100%",
                                  height: "25px",
                                  boxSizing: "border-box",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                paddingTop: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              No of Parts
                            </div>
                            <div
                              style={{
                                flex: 1,
                                paddingLeft: "5px",
                                fontWeight: "bold",
                              }}
                            >
                              <input
                                type="number"
                                defaultValue={
                                  sizeRatioVersionNew[0]?.numberofparts
                                }
                                onChange={(e) => {
                                  debugger;
                                  sizeRatioVersionNew[0].numberofparts =
                                    parseInt(e.target.value);
                                }}
                                style={{
                                  width: "100%",
                                  height: "25px",
                                  boxSizing: "border-box",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                padding: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Marker Cons. Pc
                            </div>
                            <div
                              style={{
                                flex: 1,
                                padding: "3px",
                                fontWeight: "bold",
                                background: "#87CEEB",
                              }}
                            >
                              {sizeRatioVersionNew[0]?.ratiototal > 0
                                ? parseFloat(
                                    (sizeRatioVersionNew[0]?.markerlengthyds +
                                      sizeRatioVersionNew[0]?.markerlengthinch /
                                        36) /
                                      sizeRatioVersionNew[0]?.ratiototal
                                  ).toFixed(6)
                                : 0}
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>

                <td
                  style={{
                    verticalAlign: "top",
                    width: "15%",
                    border: "1px solid #ccc",
                  }}
                >
                  <table className="common-table">
                    <tbody>
                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                paddingTop: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Fabric Width{" "}
                              <span style={{ color: "#db7948c9" }}>(Inch)</span>
                            </div>
                            <div
                              style={{
                                flex: 1,
                                paddingLeft: "5px",
                                fontWeight: "bold",
                              }}
                            >
                              <input
                                type="number"
                                defaultValue={
                                  sizeRatioVersionNew[0]?.fabricwidth
                                }
                                onChange={(e) => {
                                  debugger;
                                  sizeRatioVersionNew[0].fabricwidth = parseInt(
                                    e.target.value
                                  );
                                }}
                                style={{
                                  width: "100%",
                                  height: "25px",
                                  boxSizing: "border-box",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                padding: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Cutt.Width{" "}
                              <span style={{ color: "#db7948c9" }}>(Inch)</span>
                            </div>
                            <div
                              style={{
                                flex: 1,
                                fontWeight: "bold",
                              }}
                            >
                              <input
                                type="number"
                                defaultValue={
                                  sizeRatioVersionNew[0]?.cuttingwidth
                                }
                                onChange={(e) => {
                                  debugger;
                                  sizeRatioVersionNew[0].cuttingwidth =
                                    parseInt(e.target.value);
                                }}
                                style={{
                                  width: "100%",
                                  height: "25px",
                                  boxSizing: "border-box",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                paddingTop: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Shrinkage{" "}
                              <span style={{ color: "#db7948c9" }}>
                                %(Wash)
                              </span>
                            </div>
                            <div
                              style={{
                                flex: 1,
                                paddingLeft: "5px",
                                fontWeight: "bold",
                              }}
                            >
                              <input
                                type="number"
                                defaultValue={
                                  sizeRatioVersionNew[0]?.shrinkagewashper
                                }
                                onChange={(e) => {
                                  debugger;
                                  sizeRatioVersionNew[0].shrinkagewashper =
                                    parseInt(e.target.value);
                                }}
                                style={{
                                  width: "100%",
                                  height: "25px",
                                  boxSizing: "border-box",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                paddingTop: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Shrinkage
                              <span style={{ color: "#db7948c9" }}>
                                %(Steam)
                              </span>
                            </div>
                            <div
                              style={{
                                paddingLeft: "5px",
                                flex: 1,
                                fontWeight: "bold",
                              }}
                            >
                              <input
                                type="number"
                                defaultValue={
                                  sizeRatioVersionNew[0]?.shrinkagesteamper
                                }
                                onChange={(e) => {
                                  debugger;
                                  sizeRatioVersionNew[0].shrinkagesteamper =
                                    parseInt(e.target.value);
                                }}
                                style={{
                                  width: "100%",
                                  height: "25px",
                                  boxSizing: "border-box",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                paddingTop: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Marker Cons. TTL{" "}
                              <span style={{ color: "#db7948c9" }}>(Yds)</span>
                            </div>
                            <div
                              style={{
                                flex: 1,
                                paddingTop: "3px",
                                paddingLeft: "5px",
                                fontWeight: "bold",
                                background: "#87CEEB",
                              }}
                            >
                              {parseFloat(
                                sizeRatioVersionNew.reduce(
                                  (sum, it) => sum + (Number(it.sizeqty) || 0),
                                  0
                                ) *
                                  (sizeRatioVersionNew[0]?.ratiototal > 0
                                    ? parseFloat(
                                        (sizeRatioVersionNew[0]
                                          ?.markerlengthyds +
                                          sizeRatioVersionNew[0]
                                            ?.markerlengthinch /
                                            36) /
                                          sizeRatioVersionNew[0]?.ratiototal
                                      ).toFixed(6)
                                    : 0)
                              ).toFixed(5)}
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>

                <td
                  style={{
                    verticalAlign: "top",
                    width: "15%",
                    border: "1px solid #ccc",
                  }}
                >
                  <table className="common-table">
                    <tbody>
                      <tr style={{ height: "25px" }}>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                paddingTop: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Mkr Lgth
                              <span style={{ color: "#db7948c9" }}>
                                (Yds)
                              </span>{" "}
                              <span style={{ color: "red" }}>*</span>
                            </div>
                            <div
                              style={{
                                flex: 1,
                                padding: "2px",
                                fontWeight: "bold",
                              }}
                            >
                              <input
                                type="number"
                                defaultValue={
                                  sizeRatioVersionNew[0]?.markerlengthyds
                                }
                                onChange={(e) => {
                                  debugger;
                                  const updated = [...sizeRatioVersionNew];
                                  updated[0].markerlengthyds = parseInt(
                                    e.target.value
                                  );
                                  setSizeRatioVersionNew(updated);
                                }}
                                style={{
                                  width: "100%",
                                  height: "25px",
                                  boxSizing: "border-box",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>
                            <div
                              style={{
                                paddingTop: "3px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Inch <span style={{ color: "red" }}>*</span>
                            </div>
                            <div
                              style={{
                                flex: 1,
                                padding: "2px",
                                fontWeight: "bold",
                              }}
                            >
                              <input
                                type="number"
                                defaultValue={
                                  sizeRatioVersionNew[0]?.markerlengthinch
                                }
                                onChange={(e) => {
                                  const updated = [...sizeRatioVersionNew];
                                  updated[0].markerlengthinch = parseInt(
                                    e.target.value
                                  );
                                  setSizeRatioVersionNew(updated);
                                }}
                                style={{
                                  width: "100%",
                                  height: "25px",
                                  boxSizing: "border-box",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                padding: "6px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Marker Efficiency
                              <span style={{ color: "#db7948c9" }}>(%)</span>
                            </div>
                            <div
                              style={{
                                flex: 1,
                                padding: "2px",
                                fontWeight: "bold",
                              }}
                            >
                              <input
                                type="number"
                                defaultValue={
                                  sizeRatioVersionNew[0]?.markereffiper
                                }
                                onChange={(e) => {
                                  debugger;
                                  sizeRatioVersionNew[0].markereffiper =
                                    parseInt(e.target.value);
                                }}
                                style={{
                                  width: "100%",
                                  height: "30px",
                                  boxSizing: "border-box",
                                  border: "1px solid #ccc",
                                  borderRadius: "4px",
                                }}
                              />
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                padding: "6px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Ratio Total
                            </div>
                            <div
                              style={{
                                flex: 1,
                                padding: "6px",
                                fontWeight: "bold",
                                background: "#87CEEB",
                              }}
                            >
                              {sizeRatioVersionNew.reduce(
                                (sum, it) => sum + (Number(it.ratio) || 0),
                                0
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>

                      <tr>
                        <td
                          style={{
                            padding: 0,
                            border: "1px solid #bbadadff",
                            borderRadius: "2px",
                            marginBottom: "2px",
                          }}
                        >
                          <div style={{ display: "flex", width: "100%" }}>
                            <div
                              style={{
                                padding: "6px",
                                fontWeight: "bold",
                                background: "#e9ecef",
                                whiteSpace: "nowrap",
                              }}
                            >
                              Total Qty{" "}
                              <span style={{ color: "#db7948c9" }}>(PC)</span>
                            </div>
                            <div
                              style={{
                                flex: 1,
                                padding: "6px",
                                fontWeight: "bold",
                                background: "#87CEEB",
                              }}
                            >
                              {sizeRatioVersionNew.reduce(
                                (sum, it) => sum + (Number(it.sizeqty) || 0),
                                0
                              )}
                            </div>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>

                <td
                  style={{
                    verticalAlign: "top",
                    width: "70%",
                    border: "1px solid #ccc",
                  }}
                >
                  <table className="size-table">
                    <thead>
                      <tr>
                        <th
                          className="size-title"
                          colSpan={sizeRatioVersionNew.length + 2}
                        >
                          Size Ratio
                        </th>
                      </tr>
                      <tr style={{ height: "25px", padding: "1px" }}>
                        <th className="st-left">Size</th>
                        {sizeRatioVersionNew.map((it, i) => (
                          <th key={i} className="st-center">
                            {it.size}
                          </th>
                        ))}
                        <th className="st-right">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ height: "20px" }}>
                        <td
                          className="row-label"
                          style={{
                            padding: "1px",
                            lineHeight: "1",
                            fontSize: "12px",
                            fontWeight: "bold",
                          }}
                        >
                          Remaining Qty
                        </td>
                        {sizeRatioVersionNew.map((it, i) => (
                          <th
                            key={i}
                            className="st-center"
                            style={{
                              padding: "1px",
                              lineHeight: "1",
                              fontSize: "12px",
                              fontWeight: "bold",
                            }}
                          >
                            {it.qty < 0 ? 0 : it.qty}
                          </th>
                        ))}
                        <td
                          className="total-cell blue"
                          style={{
                            padding: "1px",
                            lineHeight: "1",
                            fontSize: "12px",
                            fontWeight: "bold",
                          }}
                        >
                          {sizeRatioVersionNew.reduce(
                            (sum, it) =>
                              sum + (Number(it.qty < 0 ? 0 : it.qty) || 0),
                            0
                          )}
                        </td>
                      </tr>

                      <tr style={{ height: "20px" }}>
                        <td
                          className="row-label"
                          style={{
                            padding: "1px",
                            lineHeight: "1",
                            fontSize: "12px",
                          }}
                        >
                          Ratio
                        </td>
                        {sizeRatioVersionNew.map((it, idx) => (
                          <td
                            key={idx}
                            style={{
                              padding: "1px",
                              fontSize: "12px",
                              fontWeight: "bold",
                            }}
                          >
                            <input
                              type="number"
                              readOnly={
                                parseInt(sizeRatioVersionNew[0]?.layqty || 0) >
                                0
                                  ? false
                                  : true
                              }
                              value={it.ratio ?? ""}
                              onChange={(e) => {
                                debugger;
                                if (
                                  (e.target.value *
                                    sizeRatioVersionNew[0]?.layqty || 0) <=
                                  it.balance + 1
                                ) {
                                  const updated = [...sizeRatioVersionNew];
                                  updated[idx].ratio = e.target.value;
                                  updated[idx].sizeqty =
                                    e.target.value *
                                      sizeRatioVersionNew[0]?.layqty || 0;
                                  updated[idx].sizeBalance =
                                    it.balance - updated[idx].sizeqty;
                                  updated[0].ratiototal =
                                    sizeRatioVersionNew.reduce(
                                      (sum, it) =>
                                        sum + (Number(it.ratio) || 0),
                                      0
                                    );
                                  updated[0].totalqtypcs =
                                    sizeRatioVersionNew.reduce(
                                      (sum, it) =>
                                        sum + (Number(it.sizeqty) || 0),
                                      0
                                    );
                                  updated[0].totalbalance =
                                    sizeRatioVersionNew.reduce(
                                      (sum, it) =>
                                        sum + (Number(it.sizeBalance) || 0),
                                      0
                                    );

                                  setSizeRatioVersionNew(updated);
                                } else {
                                  toast.error(
                                    "Quantity cannot be greater than Balance"
                                  );
                                  const updated = [...sizeRatioVersionNew];
                                  updated[idx].ratio = 0;
                                  updated[idx].sizeqty = 0;
                                  updated[idx].ratiototal = 0;
                                  updated[idx].totalqtypcs = 0;
                                  updated[idx].totalbalance = 0;
                                  updated[idx].sizeBalance =
                                    sizeRatioVersionNew.reduce(
                                      (sum, it) => sum + (Number(it.qty) || 0),
                                      0
                                    );
                                  setSizeRatioVersionNew(updated);
                                }
                              }}
                              className="small-input"
                              style={{
                                padding: "1px",
                                margin: "0",
                                height: "18px",
                                lineHeight: "1",
                                fontSize: "12px",
                                boxSizing: "border-box",
                              }}
                            />
                          </td>
                        ))}
                        <td
                          className="total-cell"
                          style={{
                            padding: "1px",
                            lineHeight: "1",
                            fontSize: "12px",
                            fontWeight: "bold",
                          }}
                        >
                          {sizeRatioVersionNew.reduce(
                            (sum, it) => sum + (Number(it.ratio) || 0),
                            0
                          )}
                        </td>
                      </tr>

                      <tr style={{ height: "20px" }}>
                        <td
                          className="row-label"
                          style={{
                            padding: "1px",
                            lineHeight: "1",
                            fontSize: "12px",
                          }}
                        >
                          Take Qty
                        </td>
                        {sizeRatioVersionNew.map((it, idx) => (
                          <td
                            key={idx}
                            style={{
                              padding: "1px",
                              fontSize: "12px",
                              lineHeight: "1",
                              fontWeight: "bold",
                            }}
                          >
                            {it.ratio * sizeRatioVersionNew[0]?.layqty || 0}
                          </td>
                        ))}
                        <td
                          className="total-cell blue"
                          style={{
                            padding: "1px",
                            lineHeight: "1",
                            fontSize: "12px",
                          }}
                        >
                          {sizeRatioVersionNew.reduce(
                            (sum, it) => sum + (Number(it.sizeqty) || 0),
                            0
                          )}
                        </td>
                      </tr>

                      <tr style={{ height: "20px" }}>
                        <td
                          className="row-label"
                          style={{
                            padding: "1px",
                            lineHeight: "1",
                            fontSize: "12px",
                          }}
                        >
                          Balance
                        </td>
                        {sizeRatioVersionNew.map((it, idx) => (
                          <td
                            key={idx}
                            className="balance-cell"
                            style={{
                              padding: "1px",
                              fontSize: "12px",
                              lineHeight: "1",
                              fontWeight: "bold",
                            }}
                          >
                            {it.balance - it.sizeqty}
                          </td>
                        ))}

                        <td
                          className="total-cell"
                          style={{
                            padding: "1px",
                            lineHeight: "1",
                            fontSize: "12px",
                            fontWeight: "bold",
                            backgroundColor: "#d7bb6e",
                          }}
                        >
                          {sizeRatioVersionNew.reduce(
                            (sum, it) =>
                              sum +
                              (it.balance - it.sizeqty < 0
                                ? 0
                                : it.balance - it.sizeqty),
                            0
                          )}
                        </td>
                      </tr>

                      <tr style={{ height: "20px" }}>
                        <td
                          className="row-label"
                          style={{
                            padding: "1px",
                            lineHeight: "1",
                            fontSize: "12px",
                          }}
                        >
                          Comments
                        </td>
                        <td
                          colSpan={sizeRatioVersionNew.length}
                          style={{ padding: "1px" }}
                        >
                          <input
                            type="text"
                            className="small-input"
                            style={{
                              width: "100%",
                              height: "25px",
                              boxSizing: "border-box",
                              border: "1px solid #ccc",
                              borderRadius: "4px",
                            }}
                            placeholder="Enter Comments"
                            value={
                              sizeRatioVersionNew.length > 0
                                ? sizeRatioVersionNew[0].comments ?? ""
                                : ""
                            }
                            onChange={(e) => {
                              const updated = sizeRatioVersionNew.map(
                                (item) => ({
                                  ...item,
                                  comments: e.target.value,
                                })
                              );
                              setSizeRatioVersionNew(updated);
                            }}
                          />
                        </td>
                        <td style={{ padding: "1px" }}>
                          <button
                            type="button"
                            className="btn btn-sm btn-success w-100"
                            style={{
                              height: "20px",
                              lineHeight: "1",
                              fontSize: "14px",
                              padding: "0",
                            }}
                            onClick={postSizeRatio}
                          >
                            Save
                          </button>
                          <button
                            type="button"
                            className="btn btn-sm btn-danger w-100"
                            style={{
                              height: "20px",
                              lineHeight: "1",
                              fontSize: "14px",
                              padding: "0",
                            }}
                            onClick={() => {
                              setSizeRatioVersionNewShow(true);
                              setSizeRatioVersionNew([]);
                            }}
                          >
                            Cancel
                          </button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </td>
              </tr>
            </tbody>
          </table>
        )}

        <div
          className="col-md-12"
          style={{ paddingTop: "0px", paddingLeft: "0px", marginTop: "-10px" }}
        >
          <button
            style={{ marginLeft: "-5px" }}
            hidden={sizeRatioVersionNewShow == false ? true : false}
            id="btnAddNew"
            className="btn btn-primary"
            type="button"
            onClick={(e) => {
              loadSizeRatioNew(0);
              setSizeRatioVersionNewShow(false);
              setShowUpdateButton(false);
            }}
          >
            <i className="fa fa-plus-circle"></i> Add Ratio
          </button>
          <button
            style={{ marginLeft: "-5px" }}
            hidden={showUpdateButton == true ? false : true}
            id="btnAddNew"
            className="btn btn-success"
            type="button"
            onClick={(e) => {
              updateSizeRatio();
            }}
          >
            <i className="fa fa-refresh"></i> Update Ratio
          </button>
          <button
            hidden={showUpdateButton == true ? false : true}
            id="btnAddNew"
            className="btn btn-danger"
            type="button"
            onClick={(e) => {}}
          >
            <i className="fa fa-broom"></i> Clear Changes
          </button>
        </div>
      </div>

      <React.Fragment>
        <Modal
          show={detailsModal}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{ backgroundColor: "rgb(5 140 17)" }}
            onClick={(e) => setDetailsModal(false)}
            closeButton
          >
            <Modal.Title></Modal.Title>
          </Modal.Header>
          <Modal.Body>
            <div className="card">
              <div
                className="card-body"
                style={{ backgroundColor: "#b6e2b6", paddingTop: "5px" }}
              >
                <MaterialTable
                  title="Mahedi Test"
                  columns={ColumnsDetails}
                  data={filteredDetailsData}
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
                      position: "sticky",
                      height: 10,
                      // width: "10%",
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
                      // width: "10%",
                      // padding: "2px",
                      padding: "0px 4px",
                      textAlign: "center",
                    },
                    rowStyle: {
                      fontSize: "13px",
                      border: "none",
                      height: "10px",
                      // width: "10%",
                      padding: "0px",
                      textAlign: "center",
                    },
                    rowStyle: (rowData) => {
                      const index =
                        rowData && rowData.tableData
                          ? rowData.tableData.id
                          : -1;
                      return {
                        backgroundColor:
                          index !== -1 && index % 2 === 0
                            ? "#E3F2FD"
                            : "#FAFAFA",
                        color: "white",
                        fontSize: "13px",
                        height: "30px",
                        padding: "5px",
                        textAlign: "center",
                      };
                    },
                    tableCellStyle: {
                      padding: "4px",
                      position: "sticky",
                      top: 20,
                      background: "#f5f5f5",
                      zIndex: 999,
                    },
                    filterCellStyle: {
                      position: "sticky",
                      top: 20,
                      backgroundColor: "#f5f5f5",
                      zIndex: 999,
                      textAlign: "center",
                      padding: "2px",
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
              </div>
            </div>
          </Modal.Body>
          <Modal.Footer>
            <Button
              className="btn btn-success"
              variant="primary"
              onClick={(e) => {
                handleSubmitDetails();
              }}
            >
              Add
            </Button>
            <Button
              variant="danger"
              className="btn btn-danger"
              onClick={(e) => {
                setDetailsModal(false);
              }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Item Details Modal for Consumption Details - Improved Design */}
        <Modal
          show={detailsModal}
          backdrop="static"
          keyboard={false}
          size="xl"
          centered
        >
          <Modal.Header
            style={{
              backgroundColor: "#3c8dbc",
              color: "#fff",
              padding: "12px 20px",
              borderBottom: "none",
            }}
            closeButton
          >
            <Modal.Title style={{ fontSize: "16px", fontWeight: "600" }}>
              Consumption Details
            </Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ padding: "15px 20px" }}>
            <div
              style={{
                backgroundColor: "#fff",
                border: "1px solid #dee2e6",
                borderRadius: "4px",
                overflow: "hidden",
              }}
            >
              <MaterialTable
                columns={ColumnsDetails}
                data={filteredDetailsData}
                icons={tableIcons}
                options={{
                  selection: false,
                  paging: false,
                  toolbar: false,
                  search: false,
                  filtering: true,
                  tableLayout: "fixed",
                  headerStyle: {
                    position: "sticky",
                    top: "0",
                    backgroundColor: "#3c8dbc",
                    color: "#fff",
                    fontSize: "11px",
                    fontWeight: "600",
                    textTransform: "uppercase",
                    padding: "8px 6px",
                    textAlign: "center",
                    zIndex: 1000,
                  },
                  cellStyle: {
                    color: "#212529",
                    padding: "6px 4px",
                    textAlign: "center",
                    fontSize: "11px",
                  },
                  rowStyle: (rowData) => {
                    const index =
                      rowData && rowData.tableData ? rowData.tableData.id : -1;
                    return {
                      backgroundColor:
                        index !== -1 && index % 2 === 0 ? "#f8f9fa" : "#ffffff",
                      fontSize: "11px",
                      minHeight: "36px",
                      padding: "4px",
                      textAlign: "center",
                    };
                  },
                  filterCellStyle: {
                    position: "sticky",
                    top: 41,
                    backgroundColor: "#e9ecef",
                    zIndex: 999,
                    textAlign: "center",
                    padding: "3px",
                  },
                  maxBodyHeight: "500px",
                  minBodyHeight: "250px",
                  overflowY: "auto",
                  actionsColumnIndex: -1,
                }}
                components={{
                  Cell: (props) => (
                    <MTableCell
                      {...props}
                      style={{
                        padding: "4px",
                        minHeight: "32px",
                        textAlign: "center",
                        fontSize: "11px",
                      }}
                    />
                  ),
                }}
              />
            </div>
          </Modal.Body>
          <Modal.Footer
            style={{ padding: "10px 20px", borderTop: "1px solid #dee2e6" }}
          >
            <Button
              variant="secondary"
              size="sm"
              style={{ fontSize: "12px", padding: "6px 14px" }}
              onClick={(e) => {
                setDetailsModal(false);
              }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>

        {/* Planning Job Modal */}
        <Modal
          show={showPlanningJobModal}
          onHide={() => setShowPlanningJobModal(false)}
          size="xl"
          centered
          style={{ zIndex: 1050 }}
        >
          <Modal.Header
            closeButton
            style={{
              backgroundColor: "#3c8dbc",
              color: "#fff",
              padding: "12px 20px",
              borderBottom: "none",
            }}
          >
            <Modal.Title style={{ fontSize: "16px", fontWeight: "600", display: "flex", alignItems: "center" }}>
              <i className="fas fa-bell" style={{ marginRight: "8px", color: "#ffc107" }}></i>
              Planning Job List - Next 7 Days
            </Modal.Title>
          </Modal.Header>
          <Modal.Body style={{ padding: "20px", maxHeight: "70vh", overflowY: "auto" }}>
            
            {/* Filter Section in Modal - Single Line Layout */}
            <div
              style={{
                backgroundColor: "#f8f9fa",
                padding: "10px 12px",
                borderRadius: "4px",
                marginBottom: "15px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.08)",
              }}
            >
              {/* Single Horizontal Row with Filters and Buttons */}
              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: "12px",
                flexWrap: "wrap",
                justifyContent: "space-between"
              }}>
                {/* Left side - Filter Controls */}
                <div style={{ 
                  display: "flex", 
                  alignItems: "center", 
                  gap: "12px",
                  flexWrap: "wrap",
                  flex: "1"
                }}>
                  {/* Floor Filter - Wider for Better Visibility */}
                  <div style={{ display: "flex", alignItems: "center", minWidth: "250px", maxWidth: "280px" }}>
                    <label style={{ 
                      fontSize: "12px", 
                      fontWeight: "500", 
                      marginRight: "6px", 
                      minWidth: "45px", 
                      color: "#495057"
                    }}>
                      Floor:
                    </label>
                    <Controller
                      render={({ onChange, value }) => (
                        <Select
                          styles={{
                            control: (base) => ({
                              ...base,
                              minHeight: "28px",
                              minWidth: "180px",
                              width: "100%",
                              fontSize: "12px",
                              border: "1px solid #ced4da",
                              borderRadius: "4px",
                              boxShadow: "none",
                              "&:hover": { borderColor: "#80bdff" },
                            }),
                            valueContainer: (base) => ({ 
                              ...base, 
                              padding: "2px 6px",
                              minHeight: "26px",
                            }),
                            singleValue: (base) => ({ 
                              ...base, 
                              fontSize: "12px", 
                              color: "#495057",
                              lineHeight: "1.2",
                            }),
                            input: (base) => ({
                              ...base,
                              margin: "0px",
                              padding: "0px",
                            }),
                            indicatorSeparator: () => ({ display: 'none' }),
                            dropdownIndicator: (base) => ({ 
                              ...base, 
                              padding: "2px",
                              color: "#6c757d",
                            }),
                            menu: (provided) => ({ 
                              ...provided, 
                              zIndex: 9999, 
                              fontSize: "12px",
                              marginTop: "2px",
                            }),
                            option: (base, state) => ({
                              ...base,
                              fontSize: "12px",
                              padding: "4px 8px",
                            }),
                          }}
                          options={floorOption}
                          onChange={(e) => {
                            onChange(e.label);
                            setSelectedFloor({ label: e.label, value: e.value });
                            // Clear dependent dropdowns and reset data
                            setBuyerOption([]);
                            setSelectedBuyer({ label: "", value: "" });
                            setSeasonOption([]);
                            setSelectedSeason({ label: "", value: "" });
                            setStyleOption([]);
                            setSelectedStyle({ label: "", value: "" });
                            setBuyDateOption([]);
                            setSelectedBuyDate({ label: "", value: "" });
                            setGmtColorOption([]);
                            setSelectedGmtColor({ label: "", value: "" });
                            setPlanJobData({});
                            loadBuyer(e.value);
                          }}
                          value={{ value: selectedFloor.value, label: selectedFloor.label }}
                          placeholder="Select..."
                        />
                      )}
                      name="floor"
                      control={control}
                    />
                  </div>

                  {/* From Date - Compact */}
                  <div style={{ display: "flex", alignItems: "center", minWidth: "160px" }}>
                    <label style={{ 
                      fontSize: "12px", 
                      fontWeight: "500", 
                      marginRight: "6px", 
                      minWidth: "35px", 
                      color: "#495057"
                    }}>
                      From:
                    </label>
                    <input
                      type="date"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      style={{
                        height: "28px",
                        fontSize: "11px",
                        padding: "4px 6px",
                        border: "1px solid #ced4da",
                        borderRadius: "4px",
                        outline: "none",
                        flex: 1,
                        minWidth: "110px",
                      }}
                    />
                  </div>

                  {/* To Date - Compact */}
                  <div style={{ display: "flex", alignItems: "center", minWidth: "150px" }}>
                    <label style={{ 
                      fontSize: "12px", 
                      fontWeight: "500", 
                      marginRight: "6px", 
                      minWidth: "25px", 
                      color: "#495057"
                    }}>
                      To:
                    </label>
                    <input
                      type="date"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      style={{
                        height: "28px",
                        fontSize: "11px",
                        padding: "4px 6px",
                        border: "1px solid #ced4da",
                        borderRadius: "4px",
                        outline: "none",
                        flex: 1,
                        minWidth: "110px",
                      }}
                    />
                  </div>
                </div>

                {/* Right side - Action Buttons */}
                <div style={{ display: "flex", gap: "6px", flexShrink: 0 }}>
                  <button
                    type="button"
                    className="btn btn-info btn-sm"
                    style={{
                      padding: "4px 12px",
                      fontSize: "11px",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      minHeight: "28px",
                    }}
                    onClick={async () => {
                      setLoadingJobDetails(true);
                      try {
                        loadSize();
                        await loadItemList();
                        await loadPlanJobList();
                      } catch (error) {
                        console.error("Search error:", error);
                        toast.error("Error during search operation");
                      } finally {
                        setLoadingJobDetails(false);
                      }
                    }}
                  >
                    <i className="fa fa-search"></i>
                    SEARCH
                  </button>
                  <button
                    className="btn btn-danger btn-sm"
                    style={{
                      padding: "4px 12px",
                      fontSize: "11px",
                      borderRadius: "4px",
                      display: "flex",
                      alignItems: "center",
                      gap: "4px",
                      minHeight: "28px",
                    }}
                    onClick={resetForm}
                  >
                    <i className="fa fa-repeat"></i>
                    RESET
                  </button>
                </div>
              </div>
            </div>

            {/* Planning Job List Table in Modal */}
            {(planJobData.items && planJobData.items.length > 0) ? (
              <div
                style={{
                  backgroundColor: "#fff",
                  borderRadius: "6px",
                  border: "2px solid #e9ecef",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    backgroundColor: "#495057",
                    color: "#fff",
                    padding: "12px 20px",
                    fontSize: "14px",
                    fontWeight: "600",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span>
                    <i className="fas fa-list-ul" style={{ marginRight: "8px" }}></i>
                    Job List ({planJobData.totalCount || 0} total)
                  </span>
                  <button
                    type="button"
                    onClick={clearColumnFilters}
                    style={{
                      background: "rgba(255,255,255,0.2)",
                      border: "1px solid rgba(255,255,255,0.3)",
                      color: "#fff",
                      padding: "6px 12px",
                      borderRadius: "4px",
                      fontSize: "12px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                    title="Clear all filters"
                  >
                    <i className="fa fa-times"></i>
                    Clear Filters
                  </button>
                </div>
                
                <div style={{ maxHeight: "400px", overflowY: "auto" }}>
                  <DataTable
                    columns={[
                      { name: "ID", selector: (row) => row.id, omit: true },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>Line</div>
                            <input
                              type="text"
                              placeholder="Filter..."
                              value={columnFilters.lineName}
                              onChange={(e) => handleColumnFilterChange('lineName', e.target.value)}
                              style={{
                                width: "100%",
                                padding: "3px 6px",
                                fontSize: "11px",
                                border: "1px solid #ddd",
                                borderRadius: "3px",
                                backgroundColor: "#fff",
                              }}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>
                        ),
                        selector: (row) => row.lineName,
                        sortable: true,
                        wrap: true,
                        width: "100px",
                      },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>Style</div>
                            <input
                              type="text"
                              placeholder="Filter..."
                              value={columnFilters.styleName}
                              onChange={(e) => handleColumnFilterChange('styleName', e.target.value)}
                              style={{
                                width: "100%",
                                padding: "3px 6px",
                                fontSize: "11px",
                                border: "1px solid #ddd",
                                borderRadius: "3px",
                                backgroundColor: "#fff",
                              }}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>
                        ),
                        selector: (row) => row.styleName,
                        sortable: true,
                        wrap: true,
                        width: "130px",
                      },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>Color</div>
                            <input
                              type="text"
                              placeholder="Filter..."
                              value={columnFilters.color}
                              onChange={(e) => handleColumnFilterChange('color', e.target.value)}
                              style={{
                                width: "100%",
                                padding: "3px 6px",
                                fontSize: "11px",
                                border: "1px solid #ddd",
                                borderRadius: "3px",
                                backgroundColor: "#fff",
                              }}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>
                        ),
                        selector: (row) => row.color,
                        sortable: true,
                        wrap: true,
                        width: "120px",
                      },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>Job</div>
                            <input
                              type="text"
                              placeholder="Filter..."
                              value={columnFilters.jobtitle}
                              onChange={(e) => handleColumnFilterChange('jobtitle', e.target.value)}
                              style={{
                                width: "100%",
                                padding: "3px 6px",
                                fontSize: "11px",
                                border: "1px solid #ddd",
                                borderRadius: "3px",
                                backgroundColor: "#fff",
                              }}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>
                        ),
                        selector: (row) => row.jobtitle,
                        sortable: true,
                        wrap: true,
                        width: "150px",
                      },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>Buyer</div>
                            <input
                              type="text"
                              placeholder="Filter..."
                              value={columnFilters.buyer}
                              onChange={(e) => handleColumnFilterChange('buyer', e.target.value)}
                              style={{
                                width: "100%",
                                padding: "3px 6px",
                                fontSize: "11px",
                                border: "1px solid #ddd",
                                borderRadius: "3px",
                                backgroundColor: "#fff",
                              }}
                              onClick={(e) => e.stopPropagation()}
                            />
                          </div>
                        ),
                        selector: (row) => row.buyer,
                        sortable: true,
                        wrap: true,
                        width: "120px",
                      },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>TTL Order</div>
                          </div>
                        ),
                        selector: (row) => row.orderQty,
                        sortable: true,
                        width: "100px",
                        cell: (row) => (
                          <span
                            style={{
                              display: "inline-block",
                              padding: "4px 8px",
                              borderRadius: "12px",
                              backgroundColor: "#007bff",
                              color: "white",
                              fontSize: "11px",
                              fontWeight: "600",
                              minWidth: "45px",
                              textAlign: "center",
                              boxShadow: "0 1px 3px rgba(0,123,255,0.3)"
                            }}
                          >
                            {row.orderQty?.toLocaleString() || 0}
                          </span>
                        ),
                      },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>Percent</div>
                          </div>
                        ),
                        selector: (row) => row.addqtypctg,
                        sortable: true,
                        width: "80px",
                        cell: (row) => (
                          <span
                            style={{
                              display: "inline-block",
                              padding: "4px 8px",
                              borderRadius: "12px",
                              backgroundColor: "#6f42c1",
                              color: "white",
                              fontSize: "11px",
                              fontWeight: "600",
                              minWidth: "40px",
                              textAlign: "center",
                              boxShadow: "0 1px 3px rgba(111,66,193,0.3)"
                            }}
                          >
                            {row.addqtypctg || 0}%
                          </span>
                        ),
                      },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>Plan QTY</div>
                          </div>
                        ),
                        selector: (row) => row.jobqty,
                        sortable: true,
                        width: "100px",
                        cell: (row) => (
                          <span
                            style={{
                              display: "inline-block",
                              padding: "4px 8px",
                              borderRadius: "12px",
                              backgroundColor: "#28a745",
                              color: "white",
                              fontSize: "11px",
                              fontWeight: "600",
                              minWidth: "50px",
                              textAlign: "center",
                              boxShadow: "0 1px 3px rgba(40,167,69,0.3)"
                            }}
                          >
                            {row.jobqty?.toLocaleString() || 0}
                          </span>
                        ),
                      },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>Balance</div>
                          </div>
                        ),
                        selector: (row) => row.balanceQty,
                        sortable: true,
                        width: "100px",
                        cell: (row) => {
                          const balance = row.balanceQty || 0;
                          const backgroundColor = balance === 0 ? "#6c757d" : balance > 0 ? "#fd7e14" : "#dc3545";
                          return (
                            <span
                              style={{
                                display: "inline-block",
                                padding: "4px 8px",
                                borderRadius: "12px",
                                backgroundColor: backgroundColor,
                                color: "white",
                                fontSize: "11px",
                                fontWeight: "600",
                                minWidth: "50px",
                                textAlign: "center",
                                boxShadow: `0 1px 3px ${backgroundColor}40`
                              }}
                            >
                              {balance.toLocaleString()}
                            </span>
                          );
                        },
                      },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>Start Date</div>
                          </div>
                        ),
                        selector: (row) => row.pcd,
                        sortable: true,
                        width: "110px",
                      },
                      {
                        name: (
                          <div>
                            <div style={{ marginBottom: "4px", fontSize: "12px", fontWeight: "600" }}>End Date</div>
                          </div>
                        ),
                        selector: (row) => row.prodenddate,
                        sortable: true,
                        width: "110px",
                      },
                    ]}
                    data={filteredJobData.items || []}
                    highlightOnHover
                    fixedHeader
                    fixedHeaderScrollHeight="400px"
                    pagination
                    paginationServer
                    paginationTotalRows={filteredJobData.totalCount || 0}
                    paginationPerPage={planJobCountPerPage}
                    paginationComponentOptions={{
                      noRowsPerPage: true,
                    }}
                    onChangePage={(page) => {
                      setLoadingJobDetails(true);
                      setPlanJobPage(page);
                    }}
                    selectableRows
                    selectableRowsHighlight
                    selectableRowSelected={(row) => {
                      return selectedPlanJobRows.some(selectedRow => selectedRow?.id === row.id);
                    }}
                    onSelectedRowsChange={handleJobCheckboxChange}
                    customStyles={{
                      rows: {
                        style: {
                          minHeight: "40px",
                          fontSize: "12px",
                        },
                      },
                      headCells: {
                        style: {
                          fontSize: "12px",
                          fontWeight: "600",
                          backgroundColor: "#f8f9fa",
                          color: "#495057",
                          padding: "10px 8px",
                          borderBottom: "2px solid #dee2e6",
                        },
                      },
                      cells: {
                        style: {
                          fontSize: "12px",
                          padding: "8px",
                        },
                      },
                    }}
                    noHeader={true}
                  />
                </div>
              </div>
            ) : (
              <div
                style={{
                  textAlign: "center",
                  padding: "40px 20px",
                  color: "#6c757d",
                  backgroundColor: "#f8f9fa",
                  borderRadius: "6px",
                  border: "2px dashed #dee2e6",
                }}
              >
                <i className="fas fa-search" style={{ fontSize: "48px", marginBottom: "16px", color: "#adb5bd" }}></i>
                <h5 style={{ marginBottom: "8px", color: "#6c757d" }}>No Jobs Found</h5>
                <p style={{ margin: "0", fontSize: "14px" }}>
                  Please select floor and date range, then click Search to load planning jobs.
                </p>
              </div>
            )}

            {/* Selected Items Summary */}
            {selectedPlanJobRows.length > 0 && (
              <div
                style={{
                  marginTop: "20px",
                  padding: "15px",
                  backgroundColor: "#e8f5e8",
                  borderRadius: "6px",
                  border: "1px solid #28a745",
                }}
              >
                <h6 style={{ color: "#155724", marginBottom: "10px", fontWeight: "600" }}>
                  <i className="fas fa-check-circle" style={{ marginRight: "8px" }}></i>
                  Selected Jobs ({selectedPlanJobRows.length})
                </h6>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  {selectedPlanJobRows.slice(0, 5).map((job, index) => (
                    <span
                      key={index}
                      style={{
                        display: "inline-block",
                        padding: "4px 8px",
                        backgroundColor: "#28a745",
                        color: "white",
                        borderRadius: "12px",
                        fontSize: "11px",
                        fontWeight: "500",
                      }}
                    >
                      {job.styleName} - {job.color}
                    </span>
                  ))}
                  {selectedPlanJobRows.length > 5 && (
                    <span
                      style={{
                        display: "inline-block",
                        padding: "4px 8px",
                        backgroundColor: "#6c757d",
                        color: "white",
                        borderRadius: "12px",
                        fontSize: "11px",
                        fontWeight: "500",
                      }}
                    >
                      +{selectedPlanJobRows.length - 5} more
                    </span>
                  )}
                </div>
              </div>
            )}
          </Modal.Body>
          <Modal.Footer style={{ padding: "15px 20px", borderTop: "2px solid #e9ecef" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
              <span style={{ fontSize: "13px", color: "#6c757d" }}>
                {selectedPlanJobRows.length > 0 && (
                  <>
                    <i className="fas fa-info-circle" style={{ marginRight: "6px" }}></i>
                    {selectedPlanJobRows.length} job(s) selected
                  </>
                )}
              </span>
              <div style={{ display: "flex", gap: "10px" }}>
                {selectedPlanJobRows.length > 0 && (
                  <button
                    className="btn btn-success"
                    style={{
                      fontSize: "13px",
                      padding: "8px 16px",
                      borderRadius: "6px",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                    onClick={() => {
                      handleAddSelectedItems();
                      setShowPlanningJobModal(false);
                    }}
                  >
                    <i className="fas fa-plus"></i>
                    Add Selected Items
                  </button>
                )}
                <button
                  className="btn btn-secondary"
                  style={{
                    fontSize: "13px",
                    padding: "8px 16px",
                    borderRadius: "6px",
                  }}
                  onClick={() => setShowPlanningJobModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </Modal.Footer>
        </Modal>


      </React.Fragment>
    </div>
  );
}
export default CuttingConsumptionCreate;
