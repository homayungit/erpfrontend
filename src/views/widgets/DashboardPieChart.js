import React, { useEffect, useState } from "react";
import { CCard, CCardBody, CCardGroup, CCardHeader } from "@coreui/react";
import { DocsLink } from "src/reusable";
import {
  CChartPie,
  CChartBar,
  CChartDoughnut,
  CChartLine,
} from "@coreui/react-chartjs";
import instance from "src/axios/axiosHeader";
function DashboardPieChart() {
  function getRandomColor() {
    var letters = "0123456789ABCDEF";
    var color = "#";
    for (var i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  const [backgroundColor, setBackgroundColor] = useState([]);
  const [data, setData] = useState([]);
  const [label, setLabel] = useState([]);
  const [totalLine, setTotalLine] = useState(0);

  // target  vs achive
  const [achiveData, setAchiveData] = useState([]);
  const [targetData, setTargetData] = useState([]);
  const [targetLabel, setTargetLabel] = useState([]);
  // Efficiency
  const [buyerDataEfficiency, setBuyerDataEfficiency] = useState([]);
  const [avgEfficiencyData, setAvgEfficiencyData] = useState([]);

  //shipment

  const [buyerwiseshipmentPcsData, setBuyerwiseshipmentPcsData] = useState([]);
  const [buyerwiseshipmentCartonData, setBuyerwiseshipmentCartonData] =
    useState([]);

  const [buyerwiseshipmentLabel, setBuyerwiseshipmentLabel] = useState([]);

  useEffect(() => {
    loadBuyerWiseLine();
    loadBuyerWiseTgtVsAchive();
    loadBuyerWiseEfficiency();
    loadBuyerWiseShipment();
  }, []);

  const loadBuyerWiseLine = () => {
    instance.post("Dashboard/DailyBuyerWiseLine").then((res) => {
      var Array = JSON.parse(res.data.res);
      var arraybackground = [];
      if (Array !== null) {
        var arraydata = [];
        var arraylabel = [];
        var totalLine = 0;
        Array.forEach((element) => {
          arraybackground.push(getRandomColor());
          arraydata.push(element.TotalLine);
          arraylabel.push(element.BuyerName);
          totalLine = totalLine + element.TotalLine;
        });
        setBackgroundColor(arraybackground);
        setData(arraydata);
        setLabel(arraylabel);
        setTotalLine(totalLine);
      }
    });
  };

  const loadBuyerWiseTgtVsAchive = () => {
    instance.post("Dashboard/DailyBuyerWiseTgtVSAchive").then((res) => {
      var Array = JSON.parse(res.data.res);
      if (Array !== null) {
        var leveldata = [];
        var arrayAchivedata = [];
        var arraytargetlabel = [];

        Array.forEach((element) => {
          arrayAchivedata.push(element.Achive);
          arraytargetlabel.push(element.DayTarget);
          leveldata.push(element.BuyerName);
        });
        // console.log(leveldata);
        // console.log(arrayAchivedata);
        // console.log(arraytargetlabel);

        setTargetLabel(leveldata);
        setAchiveData(arrayAchivedata);
        setTargetData(arraytargetlabel);
      }
    });
  };
  const loadBuyerWiseEfficiency = () => {
    instance.post("Dashboard/DailyBuyerWiseEfficiency").then((res) => {
      if (res.data.res) {
        var Array = JSON.parse(res.data.res);
        if (Array !== null) {
          var leveldataEFFiciency = [];
          var arrayEFFi = [];

          Array.forEach((element) => {
            arrayEFFi.push(element.AvgEfficiency);
            leveldataEFFiciency.push(element.BuyerName);
          });

          // console.log(leveldataEFFiciency)
          // console.log(arrayEFFi)

          setBuyerDataEfficiency(leveldataEFFiciency);
          setAvgEfficiencyData(arrayEFFi);
        }
      }
    });
  };

  const loadBuyerWiseShipment = () => {
    instance.post("Dashboard/shipmentStatus").then((res) => {
      if (res.data.res) {
        var Array = JSON.parse(res.data.res);
        if (Array !== null) {
          var label = [];
          var datapcs = [];
          var datacarton = [];

          Array.forEach((element) => {
            label.push(element.BuyerName);
            datapcs.push(element.DeliveryPcsQty);
            datacarton.push(element.DeliveryCartonQty);
          });

          // console.log(leveldataEFFiciency)
          // console.log(arrayEFFi)

          setBuyerwiseshipmentLabel(label);
          setBuyerwiseshipmentCartonData(datacarton);
          setBuyerwiseshipmentPcsData(datapcs);
        }
      }
    });
  };
  return (
    <CCardGroup columns className="cols-2">
      {/* <CCard>
        <CCardHeader style={{ background: "yellow" }}>
         <h5><b>Daily Buyer Wise Line -{totalLine} Lines</b> </h5> 
        </CCardHeader>
        <CCardBody>
          <CChartPie
            datasets={[
              {
                backgroundColor: backgroundColor,
                data: data,
              },
            ]}
            labels={label}
            options={{
              tooltips: {
                enabled: true,
              },
            }}
          />
        </CCardBody>
      </CCard> */}
      <CCard>
        {/* <CCardHeader style={{ background: "yellow" }}>
       
        </CCardHeader> */}
        <CCardBody>
          <u>
            <h5 style={{ textAlign: "center" }}>
              <b>Daily Buyer Wise Line Plan -{totalLine} Lines</b>{" "}
            </h5>{" "}
          </u>
          <CChartDoughnut
            datasets={[
              {
                backgroundColor: backgroundColor,
                data: data,
              },
            ]}
            labels={label}
            options={{
              tooltips: {
                enabled: true,
              },
            }}
          />
        </CCardBody>
      </CCard>
      <CCard>
        <CCardBody>
          <u>
            <h5 style={{ textAlign: "center" }}>
              <b> Buyer Wise Overall Working Efficiency</b>{" "}
            </h5>{" "}
          </u>
          <CChartBar
            datasets={[
              {
                label: "Efficiency",
                backgroundColor: "#276fe3",
                data: avgEfficiencyData,
              },
            ]}
            labels={buyerDataEfficiency}
            options={{
              tooltips: {
                enabled: true,
              },
            }}
          />
        </CCardBody>
      </CCard>
      <CCard>
        <CCardBody>
          <u>
            <h5 style={{ textAlign: "center" }}>
              <b>Daily Buyer Wise Target VS Achievement</b>{" "}
            </h5>{" "}
          </u>
          <CChartBar
            datasets={[
              {
                label: "Target",
                backgroundColor: "rgb(60, 141, 188)",
                data: targetData,
              },
              {
                label: "Achieve",
                backgroundColor: "#c284e0",
                data: achiveData,
              },
            ]}
            labels={targetLabel}
            options={{
              tooltips: {
                enabled: true,
              },
            }}
          />
        </CCardBody>
      </CCard>

      <CCard>
        <CCardBody>
          <u>
            <h5 style={{ textAlign: "center" }}>
              <b> Last Day Shipment Summary</b>{" "}
            </h5>{" "}
          </u>
          <CChartBar
            datasets={[
              {
                label: "CTN",
                backgroundColor: "rgb(0,216,255,0.9)",
                data: buyerwiseshipmentCartonData,
              },
              {
                label: "PCS",
                backgroundColor: "#e866ff",
                data: buyerwiseshipmentPcsData,
              },
            ]}
            options={{
              tooltips: {
                enabled: true,
              },
            }}
            labels={buyerwiseshipmentLabel}
          />
        </CCardBody>
      </CCard>
    </CCardGroup>
  );
}

export default DashboardPieChart;
