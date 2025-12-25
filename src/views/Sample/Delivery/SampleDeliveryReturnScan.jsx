import React, { useState, useEffect, useContext, useRef } from "react";
import { Controller, useForm } from "react-hook-form";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import MaterialTable from "material-table";
import tableIcons from "src/views/table_mui/TableMui";

function SampleDeliveryReturnScan() {
  const inputStyle = {
    width: "100%",
    height: "35px",
    border: "1px solid #ced4da",
    borderRadius: "5px",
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
  const globalValue = useContext(GlobalValue);
  const [sampleData, setSampleData] = useState([]);
  const [stickerCode, setStickerCode] = useState("");

  const ResetAll = () => {
    setStickerCode("");
    setSampleData([]);
  };

  const findData = () => {
    if (stickerCode) {
      instance
        .post(
          `sample/get_sample_delivery_scan_list/${encodeURIComponent(
            stickerCode
          )}`
        )
        .then((res) => {
          debugger;
          var vResult = JSON.parse(res.data.res);
          var vStatus = 0;

          if (vResult) {
            if (parseInt(vResult[0].ReturnStatus) == 0) {
              sampleData.map((e) => {
                if (e.StickerNo === vResult[0].StickerNo) {
                  vStatus = 1;
                }
              });

              if (vStatus == 0) {
                setSampleData((sampleData) => [...sampleData, ...vResult]);
                setStickerCode("");
              } else {
                toast.error(`Data Already Added`);
              }
            } else {
              toast.dark(`Data Already Returned`);
            }
          } else {
            toast.error("Sticker not found !!!");
          }
        }).catch(() => {
          toast.error("Sticker not found !!!");
        });
    } else {
      toast.error("Fill the Required Fields !!!");
    }
  };

  const postAllData = () => {
    var data = [];
    sampleData?.forEach((e) => {
      if (e.Qty) {
        data.push({
          DeliveryId: e.DeliveryReqId,
          DeliveryReqDate: e.DeliveryReqDate,
          GatePass: e.GatePass,
          DeliveryNo: e.DeliveryNo,
          RequisitionId: e.Requisition,
          ReqSizeDtlId: e.ReqSizeDtlId,
          StyleTypeId: e.StyleTypeId,
          GmtSubTypeId: e.GmtSubTypeId,
          Model: e.Model,
          ColorId: e.ColorId,
          SizeId: e.SizeId,
          StickerId: e.StickerId ? e.StickerId : 0,
          gmttypeid: e.GmtTypeId,
          returnType: e.type,

          companyid: e.CompanyId,
          buyerid: e.BuyerId,
          brandid: e.BrandId,
          seasonid: e.SeasonId,
          styleid: e.StyleId,
          sampletypid: e.SampleTypId,

          company: e.company,
          buyer: e.Buyer,
          brandname: e.BrandName,
          season: e.Season,
          style: e.style,
          color: e.Color,
          size: e.Size,
          gmttypename: e.GmtTypeName,
          sampletype: e.sampletype,

          ReturnQty: e.Qty,
          userid: globalValue.userid,
          adloginid: globalValue.adloginid,
        });
      }
    });

    instance
      .post("sample/CreateUpdateSampleDeliveryReqReturn", JSON.stringify(data))
      .then((res) => {
        var result = res.data.res;
        if (result === "Saved" || result === "Updated") {
          toast.success(`Successfully Saved`);
          ResetAll();
        } else {
          toast.error(`Data not saved`);
        }
      });
  };

  var columns = [
    {
      title: "Sticker No",
      field: "StickerNo",
    },
    {
      title: "Type",
      field: "type",
    },
    {
      title: "Req No",
      field: "HoReqNo",
    },
    {
      title: "Gate Pass",
      field: "GatePass",
    },
    // {
    //   title: "Delivery No",
    //   field: "DeliveryNo",
    // },
    {
      title: "company",
      field: "company",
    },
    {
      title: "Buyer",
      field: "Buyer",
    },
    {
      title: "Brand",
      field: "BrandName",
    },
    {
      title: "Season",
      field: "Season",
    },
    {
      title: "style",
      field: "style",
    },
    // {
    //   title: "Style Type",
    //   field: "StyleTypeName",
    // },
    {
      title: "Gmt Type",
      field: "GmtTypeName",
    },
    // {
    //   title: "Gmt SubType",
    //   field: "GmtSubTypeName",
    // },
    {
      title: "Model",
      field: "Model",
    },
    {
      title: "Color",
      field: "Color",
    },
    {
      title: "Size",
      field: "Size",
    },
    {
      title: "Qty",
      field: "Qty",
    },
  ];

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
                  <label className="control-label mt-2">Sticker No:</label>
                </div>
                <div className="col-md-8">
                  <input
                    autoComplete="off"
                    type="text"
                    style={inputStyle}
                    name="sticker"
                    value={stickerCode}
                    onChange={(e) => {
                      setStickerCode(e.target.value);
                    }}
                  />
                </div>
              </div>
            </div>

            <div className="form-group col-md-3">
              <div className="pull-right">
                <button
                  type="button"
                  onClick={() => {
                    findData();
                  }}
                  className="btn btn-info"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                >
                  {" "}
                  <i className="fa fa-search"> </i>Find{" "}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    ResetAll();
                  }}
                  className="btn btn-danger ml-3"
                  style={{
                    height: "30px",
                    paddingTop: "5px",
                    borderRadius: "4px",
                  }}
                >
                  {" "}
                  <i className="fa fa-repeat"> </i>Reset{" "}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* {sampleData.length > 0 && ( */}
      <div>
        <MaterialTable
          columns={columns}
          title=""
          icons={tableIcons}
          data={sampleData}
          style={{
            overflowY: "auto",
            textOverflow: "ellipsis",
            overflow: "hidden",
          }}
          options={{
            exportButton: false,
            exportAllData: true,
            paging: false,
            search: true,
            toolbar: true,
            headerStyle: {
              position: "sticky",
              backgroundColor: "#3c8dbc",
              fontSize: "11px",
              textTransform: "uppercase",
              color: "#fff",
            },
            rowStyle: {
              transition: "all 300000ms ease 0s",
              backgroundColor: "white",
              color: "black",
              opacity: "6.2 !important",
            },
            maxBodyHeight: 500,
            actionsColumnIndex: -1,
            addRowPosition: "last",
          }}
        />
        <div style={{ height: "10px" }} />
        <div className="pull-right">
          <button
            className="btn btn-primary"
            onClick={(e) => {
              postAllData();
            }}
            style={{ borderRadius: "4px" }}
          >
            {" "}
            <i className="fa fa-floppy-o "></i>
            Submit
          </button>
        </div>
        <div style={{ height: "5px" }} />
      </div>
      {/* )} */}
    </>
  );
}
export default SampleDeliveryReturnScan;
