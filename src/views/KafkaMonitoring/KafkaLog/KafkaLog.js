import React, { useState, useEffect, useContext } from "react";
import instance from "src/axios/axiosHeader";
import { toast } from "react-toastify";
import ToastLoad from "src/reusable/ToastLoad";
import GlobalValue from "src/GlobalValue";
const columnWidths = {
  checkbox: 50,
  Id: 60,
  InitialHost: 120,
  TargetFeature: 120,
  EndPoint: 250,
  Payload: 100,
  CreatedOn: 80,
};

function KafkaLog() {
  const globalValue = useContext(GlobalValue);
  const [datas, setDatas] = useState([]);
  const [filters, setFilters] = useState({
    Id: "",
    InitialHost: "",
    TargetFeature: "",
    EndPoint: "",
    Payload: "",
    CreatedOn: "",
  });
  const [selectedRows, setSelectedRows] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [jsonToShow, setJsonToShow] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    debugger
    return await instance
      .post(`KafkaHit/get_all_pending_send_data`)
      .then((res) => {
        var dt = res.data.menujson;
        if (dt) {
          var newData = JSON.parse(dt);

          setDatas(newData);
        }
      });
  };
  const filteredData = datas.filter((item) =>
    Object.keys(filters).every(
      (key) =>
        filters[key] === "" ||
        (item[key] !== null &&
          item[key]
            .toString()
            .toLowerCase()
            .includes(filters[key].toLowerCase()))
    )
  );

  const handleFilterChange = (e, key) => {
    setFilters((f) => ({ ...f, [key]: e.target.value }));
  };

  const handleCheckboxChange = (id) => {
    debugger;
    setSelectedRows((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredIds = filteredData.map((item) => item.Id);
  const allSelected =
    filteredIds.length > 0 && filteredIds.every((id) => selectedRows[id]);

  const handleSelectAll = () => {
    const newSelected = { ...selectedRows };
    if (allSelected) {
      filteredIds.forEach((id) => delete newSelected[id]);
    } else {
      filteredIds.forEach((id) => {
        newSelected[id] = true;
      });
    }
    setSelectedRows(newSelected);
  };

  const handleViewJson = (jsonStr) => {
    try {
      const parsed = JSON.parse(jsonStr);
      setJsonToShow(parsed);
      setShowModal(true);
    } catch {
      setJsonToShow({ error: "Invalid JSON" });
      setShowModal(true);
    }
  };

  const handleSendData = async () => {
    debugger
    console.log("Selected Rows:", selectedRows);
    const selectedIds = Object.keys(selectedRows).filter(
      (id) => selectedRows[id]
    );
    if (selectedIds.length === 0) {
      toast.error("Please select at least one row to send data.");
      return;
    }
    const selectedData = datas.filter(
      (row) => selectedIds.includes(row.Id.toString()) 
    );

    var data = {
      SendBy: parseInt(globalValue.userid),
      logList: selectedData,
    };
    await instance
      // .post("KafkaHit/ResendList", JSON.stringify(data))
      .post("KafkaHit/ResendList", data)
      .then((res) => {
        if (res.status === 200) {
          toast.success("Data sent successfully!");
          setSelectedRows({});
          setShowModal(false);
          setDatas([]); 
          loadData(); 
        } else {
          toast.error("Failed to send data.");
        }
      })
      .catch((error) => console.log(error));

 
    console.log("Selected Data:", selectedData);
  };


  return (
    <>
      <ToastLoad />
      <div style={{ padding: 0, fontFamily: "Arial" }}>
        <div
          style={{
            border: "1px solid #ddd",
            maxHeight: "calc(100vh - 200px)",
            overflow: "auto",
          }}
        >
          <button
            onClick={handleSendData}
            style={{
              padding: "4px 8px",
              backgroundColor: "rgb(38 74 175)",
              color: "#fff",
              border: "none",
              borderRadius: 4,
              cursor: "pointer",
              fontSize: 12,
            }}
          >
            <i className="fa fa-paper-plane" aria-hidden="true"></i>{" "}
            <b> Send Data </b>
          </button>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              tableLayout: "fixed",
            }}
          >
            <thead>
              <tr>
                <th
                  style={{
                    width: columnWidths.checkbox,
                    minWidth: columnWidths.checkbox,
                    padding: 8,
                    border: "1px solid #ddd",
                    background: "#f4f4f4",
                    position: "sticky",
                    top: 0,
                    zIndex: 5,
                  }}
                >
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={handleSelectAll}
                  />
                </th>
                {Object.keys(filters).map((key) => (
                  <th
                    key={key}
                    style={{
                      width: columnWidths[key],
                      minWidth: columnWidths[key],
                      padding: 8,
                      border: "1px solid #ddd",
                      background: "#f4f4f4",
                      position: "sticky",
                      top: 0,
                      zIndex: 5,
                      textAlign: "center",
                      fontWeight: "bold",
                      fontSize: 14,
                    }}
                  >
                    {key}
                  </th>
                ))}
              </tr>
              <tr>
                <th
                  style={{
                    width: columnWidths.checkbox,
                    minWidth: columnWidths.checkbox,
                    padding: 6,
                    border: "1px solid #ddd",
                    background: "#f4f4f4",
                    position: "sticky",
                    top: 35,
                    zIndex: 4,
                  }}
                />
                {Object.keys(filters).map((key) => (
                  <th
                    key={`filter-${key}`}
                    style={{
                      width: columnWidths[key],
                      minWidth: columnWidths[key],
                      padding: 6,
                      border: "1px solid #ddd",
                      background: "#f4f4f4",
                      position: "sticky",
                      top: 35,
                      zIndex: 4,
                    }}
                  >
                    <input
                      type="text"
                      value={filters[key]}
                      placeholder={`Filter ${key}`}
                      onChange={(e) => handleFilterChange(e, key)}
                      style={{
                        width: "90%",
                        padding: 4,
                        fontSize: 12,
                        borderRadius: 3,
                        border: "1px solid #ccc",
                      }}
                    />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredData.length === 0 ? (
                <tr>
                  <td
                    colSpan={Object.keys(filters).length + 1}
                    style={{
                      padding: 20,
                      textAlign: "center",
                      color: "#777",
                      fontSize: 16,
                    }}
                  >
                    No records found
                  </td>
                </tr>
              ) : (
                filteredData.map((item, idx) => (
                  <tr
                    key={item.Id}
                    style={{
                      backgroundColor: idx % 2 === 0 ? "#fff" : "#f9f9f9",
                    }}
                  >
                    <td
                      style={{
                        width: columnWidths.checkbox,
                        minWidth: columnWidths.checkbox,
                        padding: 8,
                        border: "1px solid #ddd",
                        textAlign: "center",
                      }}
                    >
                      <input
                        type="checkbox"
                        checked={!!selectedRows[item.Id]}
                        onChange={() => handleCheckboxChange(item.Id)}
                      />
                    </td>
                    {Object.keys(filters).map((key) => (
                      <td
                        key={key}
                        style={{
                          width: columnWidths[key],
                          minWidth: columnWidths[key],
                          padding: 8,
                          border: "1px solid #ddd",
                          fontSize: 13,
                          textAlign: "center",
                          wordBreak:
                            key === "EndPoint" ? "break-word" : "normal",
                        }}
                      >
                        {key === "Payload" ? (
                          <button
                            onClick={() => handleViewJson(item[key])}
                            style={{
                              padding: "4px 8px",
                              backgroundColor: "#007bff",
                              color: "#fff",
                              border: "none",
                              borderRadius: 4,
                              cursor: "pointer",
                              fontSize: 12,
                            }}
                          >
                            View JSON
                          </button>
                        ) : (
                          item[key]
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {showModal && (
          <div
            onClick={() => setShowModal(false)}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0,0,0,0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 9999,
            }}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                backgroundColor: "#fff",
                padding: 20,
                borderRadius: 6,
                width: 500,
                maxHeight: "80vh",
                overflowY: "auto",
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
                position: "relative",
              }}
            >
              <h3>Payload JSON</h3>
              <pre
                style={{
                  backgroundColor: "#f0f0f0",
                  padding: 10,
                  borderRadius: 4,
                  fontSize: 13,
                  maxHeight: 400,
                  overflowY: "auto",
                  whiteSpace: "pre-wrap",
                }}
              >
                {JSON.stringify(jsonToShow, null, 2)}
              </pre>
              <button
                onClick={() => setShowModal(false)}
                style={{
                  marginTop: 15,
                  backgroundColor: "#555",
                  color: "#fff",
                  border: "none",
                  padding: "8px 16px",
                  borderRadius: 4,
                  cursor: "pointer",
                }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default KafkaLog;
