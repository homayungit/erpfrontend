import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  CCreateElement,
  CSidebar,
  CSidebarBrand,
  CSidebarNav,
  CSidebarNavDivider,
  CSidebarMinimizer,
  CSidebarNavDropdown,
  CSidebarNavItem,
} from "@coreui/react";
// sidebar nav config
import navigation from "./_nav";
import instance from "src/axios/axiosHeader";
import jwt_decode from "jwt-decode";
import "./Sidebar.css";
import { Typography } from "@material-ui/core";
const TheSidebar = () => {
  const dispatch = useDispatch();
  const show = useSelector((state) => state.sidebarShow);
  const [menuarray, setmenuarray] = useState([]);
  const [menuarrayNew, setmenuarrayNew] = useState([]);

  const [searchTerm, setSearchTerm] = useState([]);
  useEffect(() => {
    var StorageMenuItem= localStorage.getItem("Menu")
    if(StorageMenuItem){
    //  console.log(JSON.parse(localStorage.getItem("Menu")))
      setmenuarray(JSON.parse(StorageMenuItem));
      setmenuarrayNew(JSON.parse(StorageMenuItem));
    }else{
      const getMenuTree = async () => {
        const token = localStorage.getItem("token");
        var decoded = jwt_decode(token);
        var id = decoded.userid;
        //console.log(decoded)
        await instance
          .post(`Menu/MenuTree/${
            encodeURIComponent(id)}`)
          .then((res) => {
           //console.log(res.data.res);
            setmenuarray(JSON.parse(res.data.res));
            localStorage.setItem("Menu",res.data.res);
            setmenuarrayNew(JSON.parse(res.data.res));
          })
          .catch((err) => {
            console.log(err);
          });
      };
      getMenuTree();
    }
  
  }, []);
  useEffect(() => {
    const results = menuarray.filter((parent) =>
      parent.name.toLowerCase().includes(searchTerm)
    );
    setmenuarray(results);
  }, [searchTerm]);

  var menuitem = [];
  if (menuarray) {
    //console.log(menuarray);
    menuitem = JSON.parse(localStorage.getItem("Menu"));
  }
  //console.log("menu",menuitem);
  const handleChange = (event) => {
    if (event.target.value === "") {
      setSearchTerm("");
      setmenuarray(menuarrayNew);
    } else {
      setSearchTerm(event.target.value);
    }
    //console.log(menuarrayNew);
  };
  const inputStyle = {
    width: "100%",
    height: "30px",
    border: "1px solid #ced4da",
    borderRadius: "0.25rem",
    color: "#000",
  };

  return (
    <CSidebar
      show={show}
      onShowChange={(val) => dispatch({ type: "set", sidebarShow: val })}
      style={{ backgroundColor: "#3c8dbc" }}
    >
      <CSidebarBrand className="d-md-down-none" to="/dashboard">
        <h3 style={{ color: "#fff" }}>
          <strong> SNOWTEX ERP</strong>
        </h3>
      </CSidebarBrand>
      {/* <input
    type="text"
    style={{color:"black"}}
    placeholder="Search"
    value={searchTerm}
    onChange={handleChange}
  />
    */}
      {/* fontSize: "1.5rem", lineHeight: "0.5rem", shahir */}
      <CSidebarNav
        id="sssss"
        style={{
          fontSize: "1.7rem",
          lineHeight: "0.8rem",
          fontWeight: "500",
          fontFamily: "cursive",
          backgroundColor: "#3c8dbc",
        }}
      >
        <CCreateElement
          items={localStorage.getItem('MenuPerm')?[]:menuitem} // For dynamic menu plz use menuitem
          components={{
            CSidebarNavDivider,
            CSidebarNavDropdown,
            CSidebarNavItem,
            // CSidebarNavTitle
          }}
        />
      </CSidebarNav>
      <CSidebarMinimizer className="c-d-md-down-none" />
    </CSidebar>
  );
};

export default React.memo(TheSidebar);
