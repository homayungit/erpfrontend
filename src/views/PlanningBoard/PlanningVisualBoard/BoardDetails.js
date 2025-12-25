import React from "react";
require("../PlanningVisualBoard/PlanningVisualBoard.css");

const BoardDetails = ({ tableData, groupedData }) => {

    return (
        <>
            <form autoComplete="off">
                <div
                    style={{
                        width: "100%",
                        height: "650px",
                        overflow: "auto",
                        border: "1px solid black",
                        marginTop: "-10px",
                    }}
                    className="fixTableHead"
                >
                    {/* <pre>{JSON.stringify(tableData, null, 2)}</pre> */}
                    <table className="table table-bordered table-hover mytable">
                        <thead
                            style={{
                                position: "sticky",
                                top: 0,
                                borderTop: "1px solid #911191",
                                zIndex: 9999,
                            }}
                        >
                            <tr style={{ textAlign: "center" }} key={1}>
                                {tableData && tableData[0] ? (
                                    <>
                                        <th
                                            className=" first-col"
                                            key={1}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b style={{ color: "white" }}>Style</b>
                                            </h5>
                                        </th>
                                        <th
                                            className=" second-col "
                                            key={3}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b style={{ color: "white" }}>Model</b>
                                            </h5>
                                        </th>
                                        <th
                                            className=" third-col"
                                            key={2}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b style={{ color: "white" }}>Part</b>
                                            </h5>
                                        </th>

                                        <th
                                            className=" fourth-col"
                                            key={3}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b style={{ color: "white" }}>Order Qty</b>
                                            </h5>
                                        </th>
                                        <th
                                            className=" fifth-col"
                                            key={4}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b style={{ color: "white" }}>Plan Qty</b>
                                            </h5>
                                        </th>
                                        <th
                                            className=" sixth-col"
                                            key={5}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b style={{ color: "white" }}>Production Qty</b>
                                            </h5>
                                        </th>
                                        <th
                                            className=" seventh-col"
                                            key={6}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b style={{ color: "white" }}>Shipment Qty</b>
                                            </h5>
                                        </th>
                                        <th
                                            className=" eighth-col"
                                            key={7}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b style={{ color: "white" }}>
                                                    {" "}
                                                    Aval. Material Qty
                                                </b>
                                            </h5>
                                        </th>
                                        <th
                                            className="ninth-col"
                                            key={8}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b style={{ color: "white" }}> Selection Qty</b>
                                            </h5>
                                        </th>
                                    </>
                                ) : null}
                                {tableData && tableData[0] ? (
                                    <>
                                        <th
                                            className=" tenth-col "
                                            key={4}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b
                                                    style={{ whiteSpace: "nowrap", color: "white" }}
                                                ></b>
                                            </h5>
                                        </th>
                                        <th
                                            className=" eleventh-col "
                                            key={4}
                                            rowSpan={3}
                                            style={{
                                                verticalAlign: "middle",
                                                textAlign: "center",
                                                backgroundColor: "#0984e3",
                                                color: "white",
                                                position: "sticky !important",
                                                top: "0px !important",
                                            }}
                                        >
                                            <h5 className="lineclass">
                                                {" "}
                                                <b
                                                    style={{ whiteSpace: "nowrap", color: "white", writingMode: "vertical-lr" }}
                                                >Prev Total</b>
                                            </h5>
                                        </th>
                                    </>
                                ) : null}
                                {tableData &&
                                    tableData[0] &&
                                    tableData[0].Calender.map((element, idx, arr) => {
                                        return (
                                            // element.Day == arr[element.Colspan - 3].Day
                                            element.Date === element.HasDate && (
                                                <th
                                                    colSpan={element.Colspan}
                                                    key={idx + 400}
                                                    style={{
                                                        verticalAlign: "middle",
                                                        textAlign: "center",
                                                        backgroundColor: "#911191",
                                                        color: "white",
                                                    }}
                                                >
                                                    <h5>
                                                        {" "}
                                                        <b style={{ color: "white" }}>
                                                            {element.DayMonth}
                                                        </b>
                                                    </h5>
                                                </th>
                                            )
                                        );
                                    })}
                            </tr>
                            <tr style={{ textAlign: "center" }} key={2}>
                                {tableData &&
                                    tableData[0] &&
                                    tableData[0].Calender.map((element, idx) => {
                                        return (
                                            <th
                                                key={idx + 1}
                                                style={{
                                                    verticalAlign: "middle",
                                                    textAlign: "center",
                                                    backgroundColor: "rgb(85 118 218 / 86%)",
                                                    width: "30px",
                                                }}
                                            >
                                                <h5>
                                                    {" "}
                                                    <b>{element.Day}</b>
                                                </h5>
                                            </th>
                                        );
                                    })}
                            </tr>
                            <tr style={{ textAlign: "center" }} key={3}>
                                {tableData &&
                                    tableData[0] &&
                                    tableData[0].Calender.map((element, idx) => {
                                        return (
                                            <th
                                                key={idx + 300}
                                                style={{
                                                    verticalAlign: "middle",
                                                    textAlign: "center",
                                                    backgroundColor: "rgb(85 118 218 / 86%)",
                                                    width: "30px",
                                                }}
                                            >
                                                <h5>
                                                    {" "}
                                                    <b>{element.DayName}</b>
                                                </h5>
                                            </th>
                                        );
                                    })}
                            </tr>
                        </thead>
                        <tbody>
                            {tableData &&
                                Object.keys(groupedData).map((styleName, idx) => {
                                    const rows = groupedData[styleName];
                                    const rowCount = rows.length; // Number of rows for the same styleName

                                    return rows.map((element, rowIdx) => {
                                        return (
                                            <tr
                                                style={{ textAlign: "center" }}
                                                key={`${styleName}-${rowIdx}`}
                                            >
                                                {/* Apply rowspan for the first row of each StyleName group */}
                                                {rowIdx === 0 ? (
                                                    <td
                                                        rowSpan={rowCount}
                                                        className="first-col"
                                                        style={{
                                                            zIndex: "1",
                                                            background: "white",
                                                            color: "black",
                                                            fontWeight: "bold",
                                                        }}
                                                    >
                                                        {element.StyleName}
                                                    </td>
                                                ) : null}
                                                <td
                                                    className="second-col"
                                                    style={{
                                                        zIndex: "1",
                                                        background: "white",
                                                        color: "black",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    {element.OrderColor}
                                                </td>
                                                <td
                                                    className="third-col"
                                                    style={{
                                                        zIndex: "1",
                                                        background: "white",
                                                        color: "black",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    {element.Operation}
                                                </td>
                                                <td
                                                    className="fourth-col"
                                                    style={{
                                                        zIndex: "1",
                                                        background: "white",
                                                        color: "black",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    {element.OrderQty}
                                                </td>
                                                <td
                                                    className=" fifth-col"
                                                    style={{
                                                        zIndex: "1",
                                                        background: "white",
                                                        color: "black",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    {element.PlanQty}
                                                </td>

                                                <td
                                                    className="sixth-col"
                                                    style={{
                                                        zIndex: "1",
                                                        background: "white",
                                                        color: "black",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    {element.ProductionQty}
                                                </td>
                                                <td
                                                    className="seventh-col"
                                                    style={{
                                                        zIndex: "1",
                                                        background: "white",
                                                        color: "black",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    {element.ShipOutPcsQty}
                                                </td>
                                                <td
                                                    className="eighth-col"
                                                    style={{
                                                        zIndex: "1",
                                                        background: "white",
                                                        color: "black",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    {element.AvailableQty}
                                                </td>
                                                <td
                                                    className="ninth-col"
                                                    style={{
                                                        zIndex: "1",
                                                        background: "white",
                                                        color: "black",
                                                        fontWeight: "bold",
                                                    }}
                                                >
                                                    {element?.SelectionQty
                                                        ? element.SelectionQty
                                                        : 0}
                                                </td>
                                                <td
                                                    className="tenth-col"
                                                    style={{
                                                        padding: 0, // Removes padding inside the parent <td>
                                                        zIndex: "1",
                                                        background: "white",
                                                    }}
                                                >
                                                    <table
                                                        className="topics"
                                                        style={{
                                                            border: "1px solid black",
                                                            borderCollapse: "collapse",
                                                            width: "100%", // Make the internal table fill the parent <td> width
                                                            height: "100%", // Make the internal table fill the parent <td> height
                                                            textAlign: "center",
                                                            whiteSpace: "nowrap",
                                                        }}
                                                    >
                                                        <tr>
                                                            <th
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                Order Qty
                                                            </th>
                                                        </tr>
                                                        {/* ----------------------- */}
                                                        <tr>
                                                            <th
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                Forecast Qty
                                                            </th>
                                                        </tr>
                                                        <tr>
                                                            <th
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                Cmltv Order+Fore.{" "}
                                                            </th>
                                                        </tr>

                                                        {/* ----------------------- */}

                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                Plan Qty
                                                            </td>
                                                        </tr>
                                                        {/* --------------------- */}
                                                        <tr>
                                                            <th
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                Line
                                                            </th>
                                                        </tr>
                                                        {/* --------------------- */}

                                                        {/* <tr>
                            <td>Plan Total</td>
                          </tr> */}
                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                Production Qty
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                Cmltv Production{" "}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                Material Inhouse{" "}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                Cmltv Mat. Inhouse{" "}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                {" "}
                                                                Balance
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </td>
                                                <td
                                                    className="eleventh-col"
                                                    style={{
                                                        padding: 0, // Removes padding inside the parent <td>
                                                        zIndex: "1",
                                                        background: "white",
                                                    }}
                                                >
                                                    <table
                                                        className="topics"
                                                        style={{
                                                            border: "1px solid black",
                                                            borderCollapse: "collapse",
                                                            width: "100%", // Make the internal table fill the parent <td> width
                                                            height: "100%", // Make the internal table fill the parent <td> height
                                                            textAlign: "center",
                                                            whiteSpace: "nowrap",
                                                        }}
                                                    >
                                                        <tr>
                                                            <th
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                {element.PrevOrderQty}
                                                            </th>
                                                        </tr>
                                                        {/* ----------------------- */}
                                                        <tr>
                                                            <th
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                {element.PrevForecastQty}
                                                            </th>
                                                        </tr>
                                                        <tr>
                                                            <th
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                {element.PrevOrderQty + element.PrevForecastQty}
                                                            </th>
                                                        </tr>

                                                        {/* ----------------------- */}

                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                {element.PrevPlanQty}
                                                            </td>
                                                        </tr>
                                                        {/* --------------------- */}
                                                        <tr>
                                                            <th
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >

                                                            </th>
                                                        </tr>
                                                        {/* --------------------- */}

                                                        {/* <tr>
                            <td>Plan Total</td>
                          </tr> */}
                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                {element.PrevProductionQty}

                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                {element.PrevProductionQty}
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                0
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                0
                                                            </td>
                                                        </tr>
                                                        <tr>
                                                            <td
                                                                style={{
                                                                    color: "black",
                                                                    fontWeight: "bold",
                                                                }}
                                                            >
                                                                {" "}
                                                                0
                                                            </td>
                                                        </tr>
                                                    </table>
                                                </td>







                                                {element &&
                                                    element.Calender.map((calenderElement, idx) => {
                                                        return (
                                                            <td
                                                                style={{
                                                                    padding: 0, // Removes padding inside the parent <td>
                                                                }}
                                                                key={idx}
                                                            >
                                                                <table
                                                                    className="topics"
                                                                    style={{
                                                                        border: "1px solid black",
                                                                        borderCollapse: "collapse",
                                                                        width: "100%", // Fill the parent <td> width
                                                                        height: "100%", // Fill the parent <td> height
                                                                        textAlign: "center",
                                                                    }}
                                                                >
                                                                    {element.details_json &&
                                                                        element.details_json.some(
                                                                            (data) =>
                                                                                calenderElement.Date ===
                                                                                data.Shipdate
                                                                        ) ? (
                                                                        element.details_json.map(
                                                                            (data, dataIdx) => {
                                                                                // Check if the calendar date equals the specific day
                                                                                if (
                                                                                    calenderElement.Date ===
                                                                                    data.Shipdate
                                                                                ) {
                                                                                    return (
                                                                                        <React.Fragment key={dataIdx}>
                                                                                            <tr>
                                                                                                <td
                                                                                                    style={{
                                                                                                        color: "black",
                                                                                                        fontWeight: "bold",
                                                                                                    }}
                                                                                                >
                                                                                                    {data?.OrderQty
                                                                                                        ? data?.OrderQty
                                                                                                        : 0}{" "}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td
                                                                                                    style={{
                                                                                                        color: "black",
                                                                                                        fontWeight: "bold",
                                                                                                    }}
                                                                                                >
                                                                                                    {data?.ForecastQty
                                                                                                        ? data?.ForecastQty
                                                                                                        : 0}{" "}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td
                                                                                                    style={{
                                                                                                        color: "black",
                                                                                                        fontWeight: "bold",
                                                                                                    }}
                                                                                                >
                                                                                                    {data?.CumOrderForeQty
                                                                                                        ? data?.CumOrderForeQty
                                                                                                        : 0}{" "}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td
                                                                                                    style={{
                                                                                                        backgroundColor:
                                                                                                            data?.PlanQty !== 0
                                                                                                                ? data.Check === 1
                                                                                                                    ? "green"
                                                                                                                    : "red"
                                                                                                                : null,
                                                                                                        color: "black",
                                                                                                        fontWeight: "bold",
                                                                                                        //color: "white",
                                                                                                    }}
                                                                                                >
                                                                                                    {data?.PlanQty
                                                                                                        ? data?.PlanQty
                                                                                                        : 0}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td
                                                                                                    style={{
                                                                                                        color: "black",
                                                                                                        fontWeight: "bold",
                                                                                                    }}
                                                                                                >
                                                                                                    {data?.Line
                                                                                                        ? data?.Line
                                                                                                        : 0}{" "}
                                                                                                </td>
                                                                                            </tr>
                                                                                            {/* <tr>
                                              <td> {PlanTotal}</td>
                                            </tr> */}
                                                                                            <tr>
                                                                                                <td
                                                                                                    style={{
                                                                                                        color: "black",
                                                                                                        fontWeight: "bold",
                                                                                                    }}
                                                                                                >
                                                                                                    {data?.ProductionQty
                                                                                                        ? data?.ProductionQty
                                                                                                        : 0}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td
                                                                                                    style={{
                                                                                                        color: "black",
                                                                                                        fontWeight: "bold",
                                                                                                    }}
                                                                                                >
                                                                                                    {data?.CumProductionQty
                                                                                                        ? data?.CumProductionQty
                                                                                                        : 0}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td
                                                                                                    style={{
                                                                                                        color: "black",
                                                                                                        fontWeight: "bold",
                                                                                                    }}
                                                                                                >
                                                                                                    {data?.TotalMaterialQty
                                                                                                        ? data?.TotalMaterialQty
                                                                                                        : 0}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td
                                                                                                    style={{
                                                                                                        color: "black",
                                                                                                        fontWeight: "bold",
                                                                                                    }}
                                                                                                >
                                                                                                    {data?.CumTotalMaterialQty
                                                                                                        ? data?.CumTotalMaterialQty
                                                                                                        : 0}
                                                                                                </td>
                                                                                            </tr>
                                                                                            <tr>
                                                                                                <td
                                                                                                    style={{
                                                                                                        color: "black",
                                                                                                        fontWeight: "bold",
                                                                                                    }}
                                                                                                >
                                                                                                    {data?.Balance
                                                                                                        ? data?.Balance
                                                                                                        : 0}
                                                                                                </td>
                                                                                            </tr>
                                                                                        </React.Fragment>
                                                                                    );
                                                                                }
                                                                                return null; // Skip rendering if the condition is not met
                                                                            }
                                                                        )
                                                                    ) : (
                                                                        // Render a placeholder row when no data matches
                                                                        <>
                                                                            <tr>
                                                                                <td
                                                                                    style={{
                                                                                        color: "black",
                                                                                        fontWeight: "bold",
                                                                                    }}
                                                                                >

                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td
                                                                                    style={{
                                                                                        color: "black",
                                                                                        fontWeight: "bold",
                                                                                    }}
                                                                                >

                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td
                                                                                    style={{
                                                                                        color: "black",
                                                                                        fontWeight: "bold",
                                                                                    }}
                                                                                >

                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td
                                                                                    style={{
                                                                                        color: "black",
                                                                                        fontWeight: "bold",
                                                                                    }}
                                                                                >

                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td
                                                                                    style={{
                                                                                        color: "black",
                                                                                        fontWeight: "bold",
                                                                                    }}
                                                                                >

                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td
                                                                                    style={{
                                                                                        color: "black",
                                                                                        fontWeight: "bold",
                                                                                    }}
                                                                                >

                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td
                                                                                    style={{
                                                                                        color: "black",
                                                                                        fontWeight: "bold",
                                                                                    }}
                                                                                >

                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td
                                                                                    style={{
                                                                                        color: "black",
                                                                                        fontWeight: "bold",
                                                                                    }}
                                                                                >

                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td
                                                                                    style={{
                                                                                        color: "black",
                                                                                        fontWeight: "bold",
                                                                                    }}
                                                                                >

                                                                                </td>
                                                                            </tr>
                                                                            <tr>
                                                                                <td
                                                                                    style={{
                                                                                        color: "black",
                                                                                        fontWeight: "bold",
                                                                                    }}
                                                                                >

                                                                                </td>
                                                                            </tr>
                                                                        </>
                                                                    )}
                                                                </table>
                                                            </td>
                                                        );
                                                    })}
                                                {/* {element &&
                element.Calender.map((element, idx) => {
                  return (
                    
                    <td>
                      <table style={{ border: '1px solid black', borderCollapse: 'collapse', width: 'auto', textAlign: 'center' }}>
                          <tr>
                            <th>1 </th>
                          </tr>
                          <tr>
                            <td>2</td>
                          </tr>
                          <tr>
                            <td>3</td>
                          </tr>
                          <tr>
                            <td>4</td>
                          </tr>
                        </table>
                        </td>
                         );
                        })}   */}
                                            </tr>
                                        );
                                    });
                                })}

                            {/* <tr>
              <td rowSpan={4}> sdfsdf</td>
              <td>sfsdf</td>

              <td>sdfsdf</td>
              <td>sdfsdf</td>
              <td>sdfsdf</td>
            </tr>

            <tr>
              <td>sfsdf</td>

              <td>sdfsdf</td>
              <td>sdfsdf</td>
              <td>sdfsdf</td>
            </tr>
            <tr>
              <td>sfsdf</td>

              <td>sdfsdf</td>
              <td>sdfsdf</td>
              <td>sdfsdf</td>
            </tr>
            <tr>
              <td>sfsdf</td>

              <td>sdfsdf</td>
              <td>sdfsdf</td>
              <td>sdfsdf</td>
            </tr>
            <tr>
              <td rowSpan={4}> sdfsdf</td>
              <td>sfsdf</td>

              <td>sdfsdf</td>
              <td>sdfsdf</td>
              <td>sdfsdf</td>
            </tr>

            <tr>
              <td>sfsdf</td>

              <td>sdfsdf</td>
              <td>sdfsdf</td>
              <td>sdfsdf</td>
            </tr>
            <tr>
              <td>sfsdf</td>

              <td>sdfsdf</td>
              <td>sdfsdf</td>
              <td>sdfsdf</td>
            </tr>
            <tr>
              <td>sfsdf</td>

              <td>sdfsdf</td>
              <td>sdfsdf</td>
              <td>sdfsdf</td>
            </tr> */}
                        </tbody>
                    </table>
                </div>
            </form>
        </>
    );
}
export default BoardDetails;
