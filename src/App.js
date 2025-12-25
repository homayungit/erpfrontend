import React, { useEffect, useState } from "react";
import {
  HashRouter,
  Redirect,
  Route,
  Switch,
  useLocation,
} from "react-router-dom";
import "./scss/style.scss";
import jwt_decode from "jwt-decode";

const loading = (
  <div className="pt-3 text-center">
    <div className="sk-spinner sk-spinner-pulse"></div>
  </div>
);

// Containers
const TheLayout = React.lazy(() => import("./containers/TheLayout"));

// Pages
const Login = React.lazy(() => import("./Login/Login"));
const Page404 = React.lazy(() => import("./views/pages/page404/Page404"));
const Page500 = React.lazy(() => import("./views/pages/page500/Page500"));

const AuthRedirectHandler = (props) => {
  const location = useLocation();
  const [redirectPath, setRedirectPath] = useState(null);
  const [allowRender, setAllowRender] = useState(false);

  useEffect(() => {
    debugger;
    console.log("location");
    const timer = setTimeout(() => {
      const query = new URLSearchParams(location.search);
      const urlParam = query.get("url");
      const eid = query.get("eid");
      const id = query.get("id");
      const param1 = query.get("param1");
      const param2 = query.get("param2");
      const param3 = query.get("param3");

      if (id) {
        localStorage.removeItem("token");
      }
      let decoded;
      const token = localStorage.getItem("token");
      if (!token) {
        setAllowRender(true);
        return;
      } else {
        let currentDate = new Date();
        decoded = jwt_decode(token);

        let date = decoded.exp;
        if (date) {
          let expDate = new Date(Number(date) * 1000);
          const searchid = id;
          if (expDate < currentDate) {
            localStorage.removeItem("token");

            console.log("location", searchid);
            if (searchid) {
              // history.push(`/login?id=${searchid}`);
              localStorage.removeItem("searchid");
              localStorage.setItem("searchid", id);
              setRedirectPath(`/login?id=${searchid}`);
            } else {
              if (token) {
                localStorage.removeItem("MenuPerm");
                setRedirectPath("/");
                return;
              } else {
                setRedirectPath("/login");
                setAllowRender(true);
                return;
              }
            }
          } else {
            if (searchid) {
              // history.push(`/login?id=${searchid}`);
              localStorage.removeItem("searchid");
              localStorage.setItem("searchid", id);
              setRedirectPath(`/login?id=${searchid}`);
            } else {
              if (token) {
                // localStorage.removeItem("MenuPerm");
                // setRedirectPath("/");
                if (!id) {
                  if (eid && eid === decoded.employeeid) {
                    switch (urlParam) {
                      case "planning":
                        setRedirectPath(
                          "/planning-board-view/Planningdashboardview"
                        );
                        break;
                      case "buyer_wise_planning":
                        setRedirectPath(
                          "/planning-board-view/planning-board-buyerwise"
                        );
                        break;
                      case "param_wise_planning":
                        setRedirectPath(
                          `/planning-board-view/Planningdashboardparamsview/${encodeURIComponent(
                            param1
                          )}/${encodeURIComponent(param2)}/${encodeURIComponent(
                            param3
                          )}`
                        );
                        break;
                      case "sample_planning_view":
                        setRedirectPath("/sample/planning/plan-board-view");
                        break;
                      default:
                        setRedirectPath("/");
                    }
                  }
                   else {
                  //   localStorage.removeItem("token");
                  //   localStorage.removeItem("Menu");
                    setAllowRender(true);
                    setRedirectPath("/");
                   }
                }
                return;
              } else {
                setRedirectPath("/login");
                setAllowRender(true);
                return;
              }
            }
          }
        }
      }

      // try {
      //   decoded = jwt_decode(token);
      // } catch (err) {
      //   localStorage.removeItem("token");
      //   localStorage.removeItem("Menu");
      //   setRedirectPath("/");
      //   return;
      // }

      if (!id) {
        if (eid && eid === decoded.employeeid) {
          switch (urlParam) {
            case "planning":
              setRedirectPath("/planning-board-view/Planningdashboardview");
              break;
            case "buyer_wise_planning":
              setRedirectPath("/planning-board-view/planning-board-buyerwise");
              break;
            case "param_wise_planning":
              setRedirectPath(
                `/planning-board-view/Planningdashboardparamsview/${encodeURIComponent(
                  param1
                )}/${encodeURIComponent(param2)}/${encodeURIComponent(param3)}`
              );
              break;
            case "sample_planning_view":
              setRedirectPath("/sample/planning/plan-board-view");
              break;
            default:
              setRedirectPath("/");
          }
        } else {
          
          localStorage.removeItem("token");
          localStorage.removeItem("Menu");
          setAllowRender(true);
        }
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [location.key]);

  if (redirectPath) return <Redirect to={redirectPath} />;
  if (allowRender) return <props.component {...props} />;
  return null;
};

const UnauthenticatedRoute = ({ component: Component, ...rest }) => (
  <Route
    {...rest}
    render={(props) => <AuthRedirectHandler {...props} component={Component} />}
  />
);

const AuthenticatedRoute = ({ component: Component, ...rest }) => (
  <Route
    {...rest}
    render={(props) =>
      localStorage.getItem("token") ? (
        <Component {...props} />
      ) : (
        <Redirect to="/login" />
      )
    }
  />
);

function App() {
  return (
    <HashRouter>
      <React.Suspense fallback={loading}>
        <Switch>
          <UnauthenticatedRoute
            exact
            path="/login"
            name="Login Page"
            component={Login}
          />
          <UnauthenticatedRoute
            exact
            path="/404"
            name="Page 404"
            component={Page404}
          />
          <UnauthenticatedRoute
            exact
            path="/500"
            name="Page 500"
            component={Page500}
          />
          <AuthenticatedRoute path="/" name="Home" component={TheLayout} />
        </Switch>
      </React.Suspense>
    </HashRouter>
  );
}

export default App;
