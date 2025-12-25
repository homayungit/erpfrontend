// import React, { useState, useEffect, useContext } from "react";
// import DataTable from "react-data-table-component";
// import ReportBaseURL from "src/axios/ReportUrl";
// import { useHistory } from "react-router";
// import { confirmAlert } from "react-confirm-alert";
// import GlobalValue from "src/GlobalValue";
// import instance from "src/axios/axiosHeader";
// import { toast } from "react-toastify";

// function DeliveryPendingList({
//   checkLengthForData,
//   data,
//   setPage,
//   page,
//   columnsPending,
//   handleDelivery,
//   handleRowSelected,
//   selectedRows,
//   countPerPage,
// }) {
//   debugger;
//   const [isdeletePermit, setIsdeletePermit] = useState(null);
//   // const countPerPage = 100;
//   // const [page, setPage] = useState(1);

//   var fromDB1 = {
//     nameofsendto: "",
//     addressofsendto: "",
//     mobileofsendto: "",
//     attentionofsendto: "",
//     serial: null,
//   };

//   const globalValue = useContext(GlobalValue);
//   const history = useHistory();
//   const inputStyle = {
//     width: "100%",
//     height: "22px",
//     border: "1px solid #ced4da",
//     borderRadius: "0.25rem",
//     color: "black",
//     backgroundColor: "white",
//     fontSize: "10px",
//   };

//   const customStyles = {
//     title: {
//       style: {
//         fontSize: "15px",
//       },
//     },
//     rows: {
//       style: {
//         minHeight: "30px",
//         padding: "25px 0px 25px 0px",
//       },
//     },
//     headCells: {
//       style: {
//         fontSize: "12px",
//         fontWeight: "300",
//         textTransform: "uppercase",
//         backgroundColor: "#3c8dbc",
//         color: "#FFF",
//         padding: "10px",
//       },
//     },
//     cells: {
//       style: {
//         fontSize: "13px",
//       },
//     },
//   };

//   return (
//     <>
//       <div className="card p-0 m-0">
//         <div className="card-body pb-0 mb-0">
//           {selectedRows.length > 1 ? (
//             <div style={{ display: "flex", alignItems: "center" }}>
//               <button
//                 className="btn btn-outline-secondary"
//                 onClick={() => handleDelivery()}
//                 style={{
//                   borderRadius: "4px",
//                   fontWeight: "bold",
//                   color: "red",
//                   fontSize: "12px",
//                 }}
//               >
//                 <i
//                   className="fa fa-location-arrow"
//                   aria-hidden="true"
//                   style={{
//                     fontSize: "20px",
//                     color: "blue",
//                     paddingRight: "13px",
//                   }}
//                 ></i>
//                 Delivery
//               </button>
//             </div>
//           ) : (
//             <div>
//               {checkLengthForData > 0 && (
//                 <div style={{ display: "flex", alignItems: "center" }}>
//                   <button
//                     className="btn btn-outline-secondary"
//                     style={{
//                       borderRadius: "4px",
//                       fontWeight: "bold",
//                       color: "red",
//                       fontSize: "12px",
//                     }}
//                     disabled="true"
//                   >
//                     <i
//                       className="fa fa-location-arrow"
//                       aria-hidden="true"
//                       style={{
//                         fontSize: "20px",
//                         color: "blue",
//                         paddingRight: "13px",
//                       }}
//                     ></i>
//                     Delivery
//                   </button>
//                 </div>
//               )}
//             </div>
//           )}
//           {checkLengthForData > 0 ? (
//             <DataTable
//               // title="Sample Requisition List"
//               columns={columnsPending}
//               data={data.items}
//               highlightOnHover
//               pagination
//               paginationServer
//               paginationTotalRows={data.totalCount}
//               paginationPerPage={countPerPage}
//               // touchScrollEnabled={true}
//               paginationComponentOptions={{
//                 noRowsPerPage: true,
//               }}
//               onChangePage={(page) => setPage(page)}
//               customStyles={customStyles}
//               noHeader={true}
//               selectableRows
//               onSelectedRowsChange={handleRowSelected}
//               fixedHeader
//               style={{
//                 overflow: "auto",
//                 // height: "800px",
//                 maxHeight: "650px",
//                 // minHeight: "450px",
//               }}
//             />
//           ) : (
//             <div>No data found!</div>
//           )}
//         </div>
//       </div>
//     </>
//   );
// }
// export default DeliveryPendingList;
