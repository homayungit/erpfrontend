import React from "react";
//import instance from 'src/axios/axiosHeader';

import { TheContent, TheSidebar, TheFooter, TheHeader } from "./index";
import $ from "jquery";

const TheLayout = () => {
  $(document).ready(function () {
    var url = window.location.href;
    var Ids = url.split("#/")[1];
    var Id = Ids.replace("/", "-")
      .replace("/", "-")
      .replace("/", "-")
      .replace("/", "-")
      .replace("&", "-")
      .replace("&", "-")
      .replace("&", "-")
      .replace("&", "-");

    // console.log(Id);
    if (Id) {
      setTimeout(function () {
        var oldMenu = localStorage.getItem("removeMenuID");
        // console.log(oldMenu);

        $("#" + oldMenu)
          .parents("li ul")
          .parents("li ul")
          .parents("li")
          .removeClass("c-show");
        $("sssss").find("li.c-show").removeClass("c-show");
        $("#sssss").parents("li ul").parents("li").removeClass("c-show");
        $("#" + parseInt(Id))
          .parents("li ul")
          .parents("li")
          .addClass("c-show");
        $("#" + parseInt(Id))
          .parents("li ul")
          .parents("li ul")
          .parents("li")
          .addClass("c-show");

        var oldMenu = localStorage.getItem("removeMenuID");
        // console.log(oldMenu);

        $("#" + oldMenu)
          .parents("li ul")
          .parents("li ul")
          .parents("li")
          .removeClass("c-show");
        //console.log(pathX);
        // localStorage.removeItem("removeMenuID");
        // console.log(Id);
        // console.log($('#' + Id).parents("li ul").parents("li ul").parents("li").get());
        // localStorage.setItem("removeMenuID", Id);
        // parent of list
        //  $('#' + Id).parents("li ul").parents("li").addClass('c-show');
        // console.log(1)
        // console.log(  $('#' + Id).parents("li ul").get());
        // console.log(  $('#' + Id).parents("li ul").parents("li").get());
        // $('#' + Id).parents("li ul li").addClass('c-show');
        // $('#' + Id).parents("li ul").css('display', 'block');
      }, 500);
    }
  });

  return (
    <div className="c-app c-default-layout">
        { localStorage.getItem('MenuPerm') ? null : <TheSidebar /> }
      
      <div className="c-wrapper">
        <TheHeader />
        <div className="c-body" style={{display:"grid"}}>
          <TheContent />
        </div>
        <TheFooter />
      </div>
    </div>
  );
};

export default TheLayout;
