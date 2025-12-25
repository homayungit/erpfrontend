import React, { Suspense, useEffect, useState } from "react";
import { Redirect, Route, Switch, useHistory } from "react-router-dom";
import { CContainer } from "@coreui/react";
import jwt_decode from "jwt-decode";
// routes config
import routes from "../routes";
import GlobalValue from "src/GlobalValue";
import instance from "src/axios/axiosHeader";
import { ariaHidden } from "@material-ui/unstyled";

import LoaderBar from "src/reusable/LoaderBar";
import { roundToNearestMinutes } from "date-fns";
import MaterialStatus from "src/views/PlanningBoard/MaterialStatus/MaterialStatus";

const loading = (
  <div className="pt-3 text-center">
    <div className="sk-spinner sk-spinner-pulse"></div>
  </div>
);
const TheContent = () => {
  const history = useHistory();
  const token = localStorage.getItem("token");
  let currentDate = new Date();
  var decoded = jwt_decode(token);
  let expirationDate = decoded.exp;
  var current_time = Date.now() / 1000;
  var diff_time = (expirationDate.toString() - current_time.toString()) * 1000;

  const [routearray, setroutearray] = useState();
  const [isTokenExpired, setIsTokenExpired] = useState();
  function Load() {
    return <LoaderBar />;
  }
  const fun = async () => {
    var decoded = jwt_decode(token);
    let date = decoded.exp;
    if (date) {
      let expDate = new Date(Number(date) * 1000);

      if (expDate < currentDate) {
        setIsTokenExpired(true);
        localStorage.removeItem("token");
        const searchid = localStorage.getItem("searchid");
        if (searchid) {
          history.push(`/login?id=${searchid}`);
        } else {
          history.push("/login");
        }
      } else {
        setIsTokenExpired(false);
      }
    }
  };

  useEffect(() => {
    const getRoute = async () => {
      var id = decoded.userid;
      //console.log(decoded)
      await instance
        .post(`Menu/RoutePermission/${encodeURIComponent(id)}`)
        .then((res) => {
          var rtX = res.data;
          rtX.push(
            {
              component: "LibraryCreateFromDevelopment",
              id: 0,
              exact: true,
              name: "Create Fabric Library",
              path: "/fabric/library/LibraryCreateFromDevelopment/:buyer/:season/:style/:r3code/:color",
            },
            {
              component: "Ho_smp_requisition_data_received_By_Id",
              id: 0,
              exact: true,
              name: "Head Office Sample Requisition Receive",
              path: "/ho-data-connection/smp-requisition/receivebyId/:Id",
            },
            {
              component: "MaterialStatus",
              id: 0,
              exact: true,
              name: "MaterialStatus",
              path: "/planning/material-status/:Id",
            },

            {
              component: "HO_Style_Received_By_ID",
              id: 0,
              exact: true,
              name: "Head Office Style Receive",
              path: "/productionorder/ho-style-mgmt/style-receive/:Id",
            },
            {
              component: "PlanningDashboardViewHO",
              id: 0,
              exact: true,
              name: "Planning Dashboard View-Line",
              path: "/planning-board-view/Planningdashboardparamsview/:LineName/:StartDate/:Style",
            },
            {
              path: "/sample/smp-requisition-details-view/:Id/:ColorName",
              exact: true,
              name: "Sample Requisition Details",
              component: "RequisitionViewDetails",
            },
            {
              path: "/planning-visual-board-view-new/:StartDate/:EndDate",
              exact: true,
              name: "Planning Visual Board View New",
              component: "PlanningVisualBoardNew",
            },
            {
              path: "/sample/bulk-pattern-make-edit/:Id/:Version",
              exact: true,
              name: "Bulk Pattern Edit",
              component: "BulkPatternMakeAddEdit",
            },
            {
              path: "/sample/bulk-pattern-check-edit/:Id/:Version",
              exact: true,
              name: "Bulk Pattern Check Edit",
              component: "BulkPatternCheckAddEdit",
            },
            {
              path: "/sample/planning/plan-board-view",
              exact: true,
              name: "Sample Plan Board View",
              component: "SmpPlanningDashboardView",
            },
            {
              path: "/sample/ho-sample-bom/:Id/:Status",
              exact: true,
              name: "HO Sample Bom",
              component: "HoSampleBomView",
            },
              {
                path: "/marker-ratio/requisition-newcut/:Id",
                exact: true,
                name: "Marker Ratio Requistion New Cut",
                component: "MarkerRatioRequisitionNewCut",
              },
          );

          // console.log(rtX);
          setroutearray(rtX);
        })
        .catch((err) => {
          // console.log(err);
          window.location.reload();
        });
      //fun();
    };
    getRoute();
  }, []);
  var routedb = [];
  //console.log(routearray.filter(s=>s.component== route.isPermission));
  var filtered = [];

  if (routearray) {
    routes.forEach((element) => {
      if (element.isPermission === "Error") {
        filtered.push(element);
      } else {
        routearray.forEach((el) => {
          
          if (element.isPermission === el.component) {
       
            filtered.push(element);
          }
        });
      }
    });
    // console.log(routearray);
    // console.log(routes);
    //console.log(filtered);
  }

  //console.log(diff_time);
  function refreshData() {
    window.localStorage.clear(); //clear all localstorage
    window.localStorage.removeItem("token");
    //console.log('called');
  }
  setInterval(() => {
    refreshData();
  }, diff_time);

  const secObj = {
    userid: decoded.userid,
    adloginid: decoded.adloginid,
  };
  return (
    <main className="c-main">
      <CContainer fluid>
        <Suspense fallback={loading}>
          <GlobalValue.Provider value={secObj}>
            <Switch>
              {filtered.map((route, idx) => {
                return (
                  route.component && (
                    <Route
                      key={idx}
                      path={route.path}
                      exact={route.exact}
                      name={route.name}
                      render={(props) =>
                        localStorage.getItem("token") ? (
                          <route.component {...props} />
                        ) : (
                          <Redirect
                            to={{
                              pathname: "/login",
                              state: { from: props.location },
                            }}
                          />
                        )
                      }
                    />
                  )
                );
              })}
              {filtered.length > 0 && <Redirect from="/" to="/dashboard" />}
            </Switch>
          </GlobalValue.Provider>
        </Suspense>
      </CContainer>
    </main>
  );
};

export default React.memo(TheContent);
