import { yupResolver } from "@hookform/resolvers/yup";
import React, { useContext, useEffect, useState } from "react";
// import _ from "lodash";
// import debounce from "debounce-promise";
import {
  Accordion,
  Card,
  Badge,
  ListGroup,
  ListGroupItem,
  useAccordionToggle,
  Button,
} from "react-bootstrap";
import { Controller, useForm } from "react-hook-form";
import * as Yup from "yup";
import AsyncSelect from "react-select/async";
import instance from "src/axios/axiosHeader";
import LoaderBar from "src/reusable/LoaderBar";
import "./UserMenu.css";
import $ from "jquery";
import { func } from "prop-types";
import { Fragment } from "react";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import { toast } from "react-toastify";
import { Label } from "@material-ui/icons";
import Select from "react-select";
import { typeOf } from "@ramonak/react-excel";
import { forEach } from "lodash";

function UserMenuPermissionList() {
  const globalValue = useContext(GlobalValue);
  //-------Scripts for checkbox parent-child

  $(".mainparent input").on("click", function () {
    var _mainparent = $(this);

    var child_header = _mainparent.parent().next().find(".card-header");

    var parentinput = $(this).parent().next().find(".parent");

    var sub_childinput = $(this).parent().next().find(".sub_child");

    var nextli = $(this).parent().next().find("ul").children();

    //var superparentinput = $(this).parent().next().find('.parent');

    //console.log(superparentinput);
    if (_mainparent.prop("checked")) {
      parentinput.each(function () {
        $(this).children().prop("checked", true);
      });
      parentinput.each(function () {
        $(this).children().prop("checked", true);
      });
      sub_childinput.each(function () {
        $(this).children().prop("checked", true);
      });
      nextli.each(function () {
        $(this).children().prop("checked", true);
      });
      child_header.each(function () {
        $(this).children().prop("checked", true);
      });
    } else {
      //console.log('parent un checked');

      parentinput.each(function () {
        $(this).children().prop("checked", false);
      });
      child_header.each(function () {
        $(this).children().prop("checked", false);
      });
      sub_childinput.each(function () {
        $(this).children().prop("checked", false);
      });

      nextli.each(function () {
        $(this).children().prop("checked", false);
      });
    }
  });

  $(".parent input").on("click", function () {
    var _parent = $(this);
    var mainparent = _parent.parent().parent().find(".card-header");
    var mainparentinput = $(this)
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .find(".mainparent")
      .children();

    var parentinput = $(this).parent().next().find(".parent").children();

    var sub_childinput = $(this).parent().next().children().find(".sub_child");

    var nextli = $(this).parent().next().find("ul").children();
    //console.log(nextli);

    // console.log(parentinput);
    if (_parent.prop("checked")) {
      mainparentinput.prop("checked", true);

      mainparent.each(function () {
        $(this).children().prop("checked", true);
      });
      parentinput.each(function () {
        $(this).children().prop("checked", true);
      });

      // sub_childinput.each(function () {
      //   $(this).children().prop('checked', true);
      // });

      nextli.each(function () {
        $(this).children().prop("checked", true);
      });
    } else {
      var parent_count = $(".parent_checkbox:checked").length;

      var status = true;

      _parent.each(function () {
        if (_parent.prop("checked")) status = false;
      });
      sub_childinput.each(function () {
        $(this).children().prop("checked", false);
      });
      nextli.each(function () {
        $(this).children().prop("checked", false);
      });
      mainparent.each(function () {
        $(this).children().prop("checked", false);
      });
      //console.log(mainparentinput);
      if (status && parent_count == 0) mainparentinput.prop("checked", false);
      // if (status && parent_count==0 ) parentinput.prop('checked', false);
    }
  });

  $(".child input").on("click", function () {
    var ths = $(this);

    var mainparentinput = $(this)
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .find(".mainparent")
      .children();

    var parentinput = $(this)
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .find(".parent")
      .children();

    var sub_childinput = $(this).parent().next().children().find(".sub_child");

    var nextli = $(this).parent().next().find("ul").children();
    //console.log(mainparentinput);
    if (ths.prop("checked")) {
      //console.log('parent checked');
      mainparentinput.prop("checked", true);

      parentinput.prop("checked", true);

      sub_childinput.each(function () {
        $(this).children().prop("checked", true);
      });

      nextli.each(function () {
        $(this).children().prop("checked", true);
      });
    } else {
      // console.log('subparent un checked');

      var status = true;

      var subparent_count = $(this)
        .closest(".accordion")
        .siblings()
        .find(".subparent_checkbox:checked").length;
      var parent_count = $(this)
        .closest(".menu_collapse")
        .find(".parent")
        .siblings()
        .find(".subparent_checkbox:checked").length;

      //console.log('subparentcount:',subparent_count,'parentcount:',parent_count);
      ths.each(function () {
        if (ths.prop("checked")) status = false;
      });

      sub_childinput.each(function () {
        $(this).children().prop("checked", false);
      });
      nextli.each(function () {
        $(this).children().prop("checked", false);
      });
      if (status && subparent_count == 0) {
        parentinput.prop("checked", false);
      }

      if (status && parent_count == 0) {
        mainparentinput.prop("checked", false);
      }
    }
  });

  $(".sub_child input").on("click", function () {
    var _sub_child = $(this);
    var mainparent = $(this)
      .closest("div")
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .prev()
      .children();

    var parent = $(this)
      .closest("div")
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .prev()
      .children();

    var childinput = $(this)
      .closest("div")
      .parent()
      .parent()
      .parent()
      .parent()
      .prev()
      .children();
    //console.log(childinput);
    var nextli = $(this).parent().next().children().children().children();
    //console.log(mainparent);
    if (_sub_child.prop("checked")) {
      mainparent.prop("checked", true);
      parent.prop("checked", true);

      childinput.prop("checked", true);
      //console.log('sub_child checked');
      nextli.each(function () {
        // console.log('sub_child')
        $(this).children().prop("checked", true);
      });
    } else {
      var status = true;
      //console.log('sub_child un checked');
      var subchild_count = $(".subchild_checkbox:checked").length;

      _sub_child.each(function () {
        //console.log('unchecked subchild')
        if (_sub_child.prop("checked")) status = false;
      });

      nextli.each(function () {
        //console.log('list subchild')
        $(this).children().prop("checked", false);
      });

      if (status && subchild_count == 0) {
        mainparent.prop("checked", false);
        parent.prop("checked", false);
        childinput.prop("checked", false);
      }

      //if (status) parentinput.prop('checked', false);
    }
  });

  $(".subchild_action input").on("click", function () {
    var ths = $(this);
    var mainparent = ths
      .closest("div")
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .prev()
      .children();
    var parent = ths
      .closest("div")
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .prev()
      .children();
    var childinput = ths
      .closest("div")
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .prev()
      .children();
    //console.log(mainparent)
    var sub_childinput = ths.closest("div").parent().prev().children();
    var sibblingsli = ths.closest("ul").find("li");

    if (ths.prop("checked")) {
      //console.log('child checked');
      mainparent.prop("checked", true);
      parent.prop("checked", true);
      childinput.prop("checked", true);
      sub_childinput.prop("checked", true);
    } else {
      var status = true;

      sibblingsli.each(function () {
        //console.log(lastCheckedCount);
        //console.log('subchild_action_list unchecked');
        if ($(this).children().prop("checked")) status = false;
      });

      var parent_count = ths
        .closest("div.subparent_card")
        .children()
        .find(".subparent_checkbox:checked").length;
      var subchild_count = ths
        .closest("div")
        .parent()
        .parent()
        .parent()
        .parent()
        .parent()
        .find(".card-body")
        .children()
        .find(".subchild_checkbox:checked").length;

      //console.log(parent_count)

      if (status && subchild_count == 0) {
        // mainparent.prop('checked', false);
        // parent.prop('checked', false);
        childinput.prop("checked", false);
      }
      if (status && subchild_count == 0 && parent_count == 0) {
        parent.prop("checked", false);
        mainparent.prop("checked", false);
      }

      if (status) sub_childinput.prop("checked", false);
    }
  });
  $(".parent_action input").on("click", function () {
    var ths = $(this);

    var superparent = ths.closest(".menu_collapse").children().children();

    //console.log(superparent)
    var mainparent = ths.closest("div").parent().prev().children();
    //var mainparent= ths.parent().children();

    var sibblingsli = ths.closest("ul").find("li");

    if (ths.prop("checked")) {
      //console.log('Subparent action checked');
      mainparent.prop("checked", true);
      superparent.prop("checked", true);
    } else {
      //console.log('Subparent action unchecked')
      var status = true;

      sibblingsli.each(function () {
        //console.log(lastCheckedCount);
        //console.log('subchild_action_list unchecked');
        if ($(this).children().prop("checked")) status = false;
      });

      if (status) mainparent.prop("checked", false);

      if (status) superparent.prop("checked", false);
    }
  });
  $(".child_action input").on("click", function () {
    var ths = $(this);
    var mainparent = ths
      .closest("div")
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .prev()
      .children();
    var parent = ths
      .closest("div")
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .prev()
      .children();
    var childinput = ths
      .closest("div")
      .parent()
      .parent()
      .parent()
      .parent()
      .parent()
      .prev()
      .children();
    //console.log(mainparent)
    var sub_childinput = ths.closest("div").parent().prev().children();
    var sibblingsli = ths.closest("ul").find("li");

    if (ths.prop("checked")) {
      //console.log('child checked');
      mainparent.prop("checked", true);
      parent.prop("checked", true);
      childinput.prop("checked", true);
      sub_childinput.prop("checked", true);
    } else {
      var status = true;
      var childaction_count = $(".childaction_checkbox:checked").length;
      var parent_count = ths
        .closest("div.subparent_card")
        .children()
        .find(".subparent_checkbox:checked").length;
      //console.log(childaction_count, 'child_action') .siblings().find('.subparent_checkbox:checked').length
      //var parent_count = $(this).closest('.card').siblings().find('.subparent_checkbox:checked').length;

      //console.log('parent_count', parent_count);

      sibblingsli.each(function () {
        //console.log(lastCheckedCount);
        //console.log('subchild_action_list unchecked');
        if ($(this).children().prop("checked")) status = false;
      });

      if (status && childaction_count == 0 && parent_count == 0) {
        childinput.prop("checked", false);
        mainparent.prop("checked", false);
        parent.prop("checked", false);
      }

      if (status) sub_childinput.prop("checked", false);
    }
  });

  //----------

  useEffect(() => {
    const reloadCount = localStorage.getItem("menuper");
    if (reloadCount < 1) {
      localStorage.setItem("menuper", String(reloadCount + 1));
      window.location.reload();
    } else {
      localStorage.removeItem("menuper");
    }
    loadUserOptions();
  }, []);
  // useEffect(() => {
  //   reset(setroot([]), setisView(false), setSelectedUser(null));
  // }, [isView]);

  const [root, setroot] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);

  const [actionArray, setactionArray] = useState({});
  const [isView, setisView] = useState(false);
  const [userList, setUserList] = useState([]);

  const loadUserOptions = (id) => {
    console.log(id);
    id === undefined ? (id = "undefined") : (id = id);
    // debugger;
    return instance
      .post(`Common/GetDropDownUser/${encodeURIComponent(id)}`)
      .then((res) => setUserList(res.data.res));
  };

  const handleChangeUser = (value) => {
    setSelectedUser(value);
  };

  const schema = Yup.object().shape({
    id: Yup.object().shape({
      id: Yup.string().required("Please Select"),
    }),
  });
  const { register, handleSubmit, errors, control, reset } = useForm({
    mode: "onTouched",
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false }),
  });

  const onSubmit = async (data) => {
    console.log(data);
    setroot([]);
    var Id = data.id.id;
    setSelectedUser(null);
    setSelectedUser(Id);
    await instance
      .post(`UserInfos/UserWiseMenu/${encodeURIComponent(Id)}`)
      .then((res) => {
        var Dt = JSON.parse(res.data.res);
        if (Dt) {
          debugger;
          Dt.forEach((element) => {
            if (element.ParentAction) {
              element.ParentAction = JSON.parse(element.ParentAction);
            }
            if (element.Sub_Parent) {
              element.Sub_Parent.forEach((elem) => {
                if (elem.Sub_ParentAction) {
                  elem.Sub_ParentAction = JSON.parse(elem.Sub_ParentAction);
                }
                if (elem.Child) {
                  elem.Child.forEach((el) => {
                    if (el.ChildAction) {
                      el.ChildAction = JSON.parse(el.ChildAction);
                    }
                    if (el.Sub_Child) {
                      el.Sub_Child.forEach((e) => {
                        if (e.Sub_ChildAction) {
                          e.Sub_ChildAction = JSON.parse(e.Sub_ChildAction);
                        }
                      });
                    }
                  });
                }
              });
            }
          });
        }
        setroot(Dt);
        setisView(true);
      })
      .catch((error) => console.log(error));
  };

  const CheckUncheck = async (e) => {
    var checktype = e.target.checked ? 1 : 0;
    setroot([]);
    await instance
      .post(
        `UserInfos/UserWiseMenuAllCheckUncheck/${encodeURIComponent(
          selectedUser
        )}/${encodeURIComponent(checktype)}`
      )
      .then((res) => {
        setroot([]);
        var Dt = JSON.parse(res.data.res);
        if (Dt) {
          Dt.forEach((element) => {
            if (element.ParentAction) {
              element.ParentAction = JSON.parse(element.ParentAction);
            }
            if (element.Sub_Parent) {
              element.Sub_Parent.forEach((elem) => {
                if (elem.Sub_ParentAction) {
                  elem.Sub_ParentAction = JSON.parse(elem.Sub_ParentAction);
                }
                if (elem.Child) {
                  elem.Child.forEach((el) => {
                    if (el.ChildAction) {
                      el.ChildAction = JSON.parse(el.ChildAction);
                    }
                    if (el.Sub_Child) {
                      el.Sub_Child.forEach((e) => {
                        if (e.Sub_ChildAction) {
                          e.Sub_ChildAction = JSON.parse(e.Sub_ChildAction);
                        }
                      });
                    }
                  });
                }
              });
            }
          });
        }
        setroot(Dt);
        setisView(true);
      })
      .catch((error) => console.log(error));
  };

  const onUpdate = async (e) => {
    e.preventDefault();
    //debugger;
    //setactionArray(root);
    reset({ id: { id: "", username: "" } });

    if (root.length > 0) {
      var finalarray = root;
      // for (let index = 0; index < root.length; index++) {
      //   const element = root[index];
      //   var array = { ...element, ...globalValue };
      //   finalarray.push(array);
      // }
      debugger;

      if (finalarray.length > 0) {
        const flattenedMenu = flattenMenu(finalarray);
        const finalFlattenedMenu = finalFlattenMenu(flattenedMenu);

        //console.log(flattenedMenu);
        console.log(JSON.stringify(finalFlattenedMenu));
        if (finalarray.length > 0) {
          await instance
            .post(
              "Menu/UpdateMenuUserWise/",
              JSON.stringify(finalFlattenedMenu)
            )
            .then(
              (res) => console.log(res),
              setisView(false),
              toast.success("Update Successfully")
            )
            .catch((error) => console.log(error));
        }
      }
    }
  };

  function flattenMenu(menuArray) {
    let flattenedArray = [];

    menuArray.forEach((menu) => {
      if (menu.Sub_Parent) {
        menu.Sub_Parent.forEach((subParent) => {
          if (subParent.Child) {
            subParent.Child.forEach((child) => {
              if (child.Sub_Child) {
                child.Sub_Child.forEach((subChild) => {
                  subChild.Action = subChild.Sub_ChildAction;
                  delete subChild.Sub_ChildAction;
                  flattenedArray.push({ ...subChild, ...globalValue });
                });
              }

              let subParentWithoutThree = { ...child };
              subParentWithoutThree.Action = subParentWithoutThree.ChildAction;
              delete subParentWithoutThree.ChildAction;
              delete subParentWithoutThree.Sub_Child;
              flattenedArray.push({ ...subParentWithoutThree, ...globalValue });
            });
          }

          let subParentWithoutTwo = { ...subParent };
          subParentWithoutTwo.Action = subParentWithoutTwo.Sub_ParentAction;
          delete subParentWithoutTwo.Sub_ParentAction;
          delete subParentWithoutTwo.Child;
          flattenedArray.push({ ...subParentWithoutTwo, ...globalValue });
        });
      }

      let subParentWithoutOne = { ...menu };
      subParentWithoutOne.Action = subParentWithoutOne.ParentAction;
      delete subParentWithoutOne.ParentAction;
      delete subParentWithoutOne.Sub_Parent;
      flattenedArray.push({ ...subParentWithoutOne, ...globalValue });
    });

    return flattenedArray;
  }
  function finalFlattenMenu(flattenedMenu) {
    let flattenedArray = [];

    flattenedMenu.forEach((element) => {
      if (parseInt(element.Active) === 1 && parseInt(element.Id) === 0) {
        var arr = [];
        if (element.Action) {
          element.Action.forEach((elem) => {
            if (parseInt(elem.Id) === 0 && parseInt(elem.Active) === 1) {
              arr.push(elem);
            }
            // if (elem.Id > 0 && elem.OldActive != elem.Active) {
            //   arr.push(elem);
            // }
          });
        }
        delete element.Action;
        element.Action = arr;
        flattenedArray.push(element);
      }

      if (
        parseInt(element.Id) > 0 &&
        parseInt(element.OldActive) != parseInt(element.Active)
      ) {
        var arr = [];
        if (element.Action) {
          element.Action.forEach((elem) => {
            if (parseInt(elem.Id) === 0 && parseInt(elem.Active) === 1) {
              arr.push(elem);
            }
            if (
              parseInt(elem.Id) > 0 &&
              parseInt(elem.OldActive) != parseInt(elem.Active)
            ) {
              arr.push(elem);
            }
          });
        }
        delete element.Action;
        element.Action = arr;
        flattenedArray.push(element);
      }
      if (
        parseInt(element.Id) > 0 &&
        parseInt(element.OldActive) === parseInt(element.Active)
      ) {
        var arr = [];
        if (element.Action) {
          element.Action.forEach((elem) => {
            if (parseInt(elem.Id) === 0 && parseInt(elem.Active) === 1) {
              arr.push(elem);
            }
            if (parseInt(elem.Id) > 0) {
              arr.push(elem);
            }
          });
        }
        delete element.Action;
        element.Action = arr;
        flattenedArray.push(element);
      }
    });

    return flattenedArray;
  }

  /*changeTab(tab,e)
  changeTabAction(tab,parent_action,e)
  changeSub_Parent(tab,c,e)
  changeSub_ParentAction(tab,c,subparent_action,e)
  changeChild(tab,c,child,e)
  changeChildAction(tab,c,child,action,e)
  changeSubChild(tab,c,child,sub_child,e)
  changeSubChildAction(tab,c,child,sub_child,action,e)*/

  function changeTab(tab, e) {
    tab.Active = e.target.checked ? 1 : 2;
    //console.log(tab.Active);
    checkedOrUnchecked(tab.ParentAction, tab.Active);
    checkedOrUnchecked_SubParent(tab.Sub_Parent, tab.Active);
    // console.log('tab',tab);
  }

  function changeTabAction(tab, parent_action, e) {
    parent_action.Active = e.target.checked ? 1 : 2;
    //console.log(parent_action.Active);
    tab.Active = parent_action.Active;
    tab.Active = VerifiedActiveOrInActive(tab.ParentAction, tab.Active);
    //console.log('tab-ac',tab);
  }

  function changeSubParents(tab, c, e) {
    //debugger;
    c.Active = e.target.checked ? 1 : 2;
    console.log(c.Active);
    checkedOrUnchecked(c.Sub_ParentAction, c.Active);
    checkedOrUnchecked_Child(c.Child, c.Active);

    tab.Active = c.Active;
    tab.Active = VerifiedActiveOrInActive(tab.Sub_Parent, tab.Active);
    //console.log('Sub_Parent',c);
    console.log("Sub_Parent", tab);
  }

  function changeSub_ParentAction(tab, c, subparent_action, e) {
    //debugger;
    subparent_action.Active = e.target.checked ? 1 : 2;
    //console.log(subparent_action.Active);
    c.Active = subparent_action.Active;
    c.Active = VerifiedActiveOrInActive(c.Sub_ParentAction, c.Active);

    tab.Active = c.Active;
    tab.Active = VerifiedActiveOrInActive(tab.Sub_Parent, tab.Active);
    //console.log('tab',tab);
  }

  function changeChild(tab, c, child, e) {
    //debugger;
    child.Active = e.target.checked ? 1 : 2;
    console.log(child.Active);
    checkedOrUnchecked(child.ChildAction, child.Active);

    c.Active = child.Active;

    c.Active = VerifiedActiveOrInActive(c.Child, c.Active);

    tab.Active = c.Active;
    tab.Active = VerifiedActiveOrInActive(tab.Sub_Parent, tab.Active);
    //console.log('Child',tab);
  }

  function changeChildAction(tab, c, child, action, e) {
    action.Active = e.target.checked ? 1 : 2;
    //console.log(action.Active);
    child.Active = action.Active;
    child.Active = VerifiedActiveOrInActive(child.ChildAction, child.Active);

    c.Active = child.Active;
    c.Active = VerifiedActiveOrInActive(c.Child, c.Active);

    tab.Active = c.Active;
    tab.Active = VerifiedActiveOrInActive(tab.Sub_Parent, tab.Active);
    //console.log('Child',tab);
  }

  function changeSubChild(tab, c, child, sub_child, e) {
    sub_child.Active = e.target.checked ? 1 : 2;
    //console.log(sub_child.Active);
    checkedOrUnchecked(sub_child.Sub_ChildAction, child.Active);

    child.Active = sub_child.Active;
    child.Active = VerifiedActiveOrInActive(child.Sub_Child, child.Active);

    c.Active = child.Active;
    c.Active = VerifiedActiveOrInActive(c.Child, c.Active);

    tab.Active = c.Active;
    tab.Active = VerifiedActiveOrInActive(tab.Sub_Parent, tab.Active);
    //console.log('SubChild', tab);
  }
  function changeSubChildAction(tab, c, child, sub_child, action, e) {
    action.Active = e.target.checked ? 1 : 2;
    //console.log(action.Active);
    sub_child.Active = action.Active;
    sub_child.Active = VerifiedActiveOrInActive(
      sub_child.Sub_ChildAction,
      sub_child.Active
    );

    child.Active = sub_child.Active;
    child.Active = VerifiedActiveOrInActive(child.ChildAction, child.Active);

    c.Active = child.Active;
    c.Active = VerifiedActiveOrInActive(c.Child, c.Active);

    tab.Active = c.Active;
    tab.Active = VerifiedActiveOrInActive(tab.Sub_Parent, tab.Active);
    //console.log('SubChild-ac', tab);
  }
  function CheckCount(x, y) {
    return x == 0 ? y : 1;
  }

  function checkedOrUnchecked_SubParent(x, y) {
    //console.log('tab-SubParent',x);
    if (x !== undefined)
      x.forEach((m) => {
        m.Active = y;
        checkedOrUnchecked(m.Sub_ParentAction, m.Active);
        checkedOrUnchecked_Child(m.Child, m.Active);
      });
  }

  function checkedOrUnchecked_Child(x, y) {
    // console.log('tab-child',x);
    if (x !== undefined)
      x.forEach((m) => {
        m.Active = y;
        checkedOrUnchecked(m.ChildAction, m.Active);
        if (m.Sub_Child != undefined)
          m.Sub_Child.forEach((mm) => {
            mm.Active = m.Active;
            //console.log('sub-child-mm',mm);
            checkedOrUnchecked(mm.Sub_ChildAction, mm.Active);
          });
      });
  }

  function checkedOrUnchecked(x, y) {
    if (x !== undefined)
      x.forEach((m) => {
        m.Active = y;
      });
  }
  function VerifiedActiveOrInActive(x, y) {
    return x !== undefined
      ? x.length > 0
        ? CheckCount(x.filter((f) => f.Active == 1).length, y)
        : y
      : y;
  }

  return (
    <Fragment>
      <ToastLoad />

      <form key={1} onSubmit={handleSubmit(onSubmit)} autoComplete="off">
        <div className="row form-group">
          <label className="col-sm-1 col-md-0  pull-right required">
            User:
          </label>
          <div className="col-md-4 ">
            <Controller
              control={control}
              name="id"
              defaultValue={{ id: "", username: "Please select" }}
              as={
                <Select
                  classNamePrefix="select"
                  cacheOptions
                  defaultOptions
                  styles={{
                    menu: (provided) => ({
                      ...provided,
                      zIndex: 9999,
                      width: 400,
                    }),
                  }}
                  getOptionLabel={(e) => e.username}
                  getOptionValue={(e) => e.id}
                  options={userList ? userList : []}
                  onInputChange={(val) => {
                    if (typeof val === "string") {
                      loadUserOptions(val);
                      setisView(false);
                    }
                  }}
                />
              }
            />
            {errors.id && (
              <span style={{ color: "hotpink" }}>{errors.id.id.message}</span>
            )}
          </div>
          <div className="col-md-2">
            <ul className="list-inline m-0 pull-left">
              <li className="list-inline-item">
                <button
                  type="submit"
                  className="btn btn-primary"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Save"
                >
                  <i className="fa fa-search"></i> Search
                </button>
              </li>
            </ul>
            <ul className="list-inline m-0 pull-left">
              <li className="list-inline-item">
                <button
                  type="button"
                  className="btn btn-danger"
                  data-toggle="tooltip"
                  data-placement="top"
                  title="Clear"
                  onClick={() => {
                    setSelectedUser(null);
                    reset(
                      // { id: { id: "", username: "" } },
                      selectedUser,
                      setroot([]),
                      setisView(false),
                      setSelectedUser({ label: "", value: "" })
                    );
                  }}
                >
                  <i className="fa fa-repeat"></i> Clear
                </button>
              </li>
            </ul>
          </div>
        </div>
      </form>

      <br />
      {isView == true && root && (
        <form key={2} onSubmit={handleSubmit(onUpdate)}>
          <div className="d-flex">
            <div
              className="form-check"
              style={{
                marginTop: "5px",
                padding: "3px 11px 8px 24px",
                fontSize: "revert",
                fontWeight: "700",
                color: "brown",
                background: "yellowgreen",
                width: "350px",
                height: "35px",
                fontSize: "18px",
              }}
            >
              <input
                className="form-check-input"
                type="checkbox"
                value=""
                id="flexCheckDefault"
                onClick={(e) => CheckUncheck(e)}
              />{" "}
              &nbsp;&nbsp;&nbsp;
              <label className="form-check-label" for="flexCheckDefault">
                {" "}
                Check / Uncheck ALL
              </label>
            </div>{" "}
            <div className="row">
              <div className="col-md-12">
                <ul className="list-inline m-0 pull-left">
                  <li className="list-inline-item">
                    <button
                      type="submit"
                      className="btn btn-info"
                      data-toggle="tooltip"
                      data-placement="top"
                      title="Update"
                      onClick={onUpdate}
                    >
                      <i className="fa fa-floppy-o"></i> Update
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </div>
          <br />
          {root ? (
            root.map((tab, i) => (
              <Accordion key={i} defaultActiveKey={0}>
                <div
                  className="card menu_collapse"
                  style={{ maxWidth: "450px", backgroundColor: "#ebd834" }}
                >
                  <div
                    className="mainparent card-header"
                    style={{ fontSize: "15px", color: "#000" }}
                  >
                    <input
                      type="checkbox"
                      name="main_parent_menu"
                      defaultChecked={tab.Active == 1 ? true : false}
                      value={tab.MenuId}
                      onChange={(e) => changeTab(tab, e)}
                      onClick={(e) => changeTab(tab, e)}
                    />
                    <Accordion.Toggle
                      as={Button}
                      variant="link"
                      eventKey={tab.MenuId}
                      style={{ fontSize: "12px", color: "#000" }}
                    >
                      {tab.MenuName}
                    </Accordion.Toggle>
                  </div>
                  <Accordion.Collapse eventKey={tab.MenuId}>
                    <div className="card-body">
                      <ul className="list-group parent_action">
                        {tab.ParentAction &&
                          tab.ParentAction.map((parent_action, indx) => (
                            <li
                              className="list-group-item"
                              key={indx}
                              style={{ backgroundColor: "lightgreen" }}
                            >
                              <input
                                type="checkbox"
                                name="main_parent_menuaction"
                                defaultChecked={
                                  parent_action.Active == 1 ? true : false
                                }
                                value={parent_action.MenuId}
                                onChange={(e) =>
                                  changeTabAction(tab, parent_action, e)
                                }
                                onClick={(e) =>
                                  changeTabAction(tab, parent_action, e)
                                }
                              />
                              <label>{parent_action.ActionName} </label>
                            </li>
                          ))}
                      </ul>
                      {tab.Sub_Parent &&
                        tab.Sub_Parent.map((c, idx) => (
                          <Accordion key={idx} defaultActiveKey={0}>
                            <div
                              className="card subparent_card"
                              style={{
                                backgroundColor: "#fcb89f",
                                fontSize: "12px",
                              }}
                            >
                              <div className="parent card-header">
                                <input
                                  type="checkbox"
                                  className="parent_checkbox"
                                  name="parent_menu"
                                  defaultChecked={c.Active == 1 ? true : false}
                                  value={c.MenuId}
                                  onClick={(e) => changeSubParents(tab, c, e)}
                                  onChange={(e) => changeSubParents(tab, c, e)}
                                />
                                <Accordion.Toggle
                                  as={Button}
                                  variant="link"
                                  eventKey={c.MenuId}
                                  style={{ fontSize: "12px", color: "#000" }}
                                >
                                  {c.MenuName}
                                </Accordion.Toggle>
                              </div>
                              <Accordion.Collapse eventKey={c.MenuId}>
                                <div className="card-body">
                                  <ul className="list-group parent_action">
                                    {c.Sub_ParentAction &&
                                      c.Sub_ParentAction.map(
                                        (subparent_action, indx) => (
                                          <li
                                            className="list-group-item"
                                            key={indx}
                                            style={{
                                              backgroundColor: "lightgreen",
                                            }}
                                          >
                                            <input
                                              type="checkbox"
                                              name="parent_menuaction"
                                              defaultChecked={
                                                subparent_action.Active == 1
                                                  ? true
                                                  : false
                                              }
                                              value={subparent_action.MenuId}
                                              onChange={(e) =>
                                                changeSub_ParentAction(
                                                  tab,
                                                  c,
                                                  subparent_action,
                                                  e
                                                )
                                              }
                                              onClick={(e) =>
                                                changeSub_ParentAction(
                                                  tab,
                                                  c,
                                                  subparent_action,
                                                  e
                                                )
                                              }
                                            />
                                            <label>
                                              {subparent_action.ActionName}
                                            </label>
                                          </li>
                                        )
                                      )}
                                  </ul>
                                  {c.Child &&
                                    c.Child.map((child, index) => (
                                      <Accordion
                                        key={index}
                                        defaultActiveKey={0}
                                      >
                                        <div
                                          className="card"
                                          style={{ backgroundColor: "#03a0fc" }}
                                        >
                                          <div
                                            className="child card-header"
                                            style={{
                                              backgroundColor: "#03a0fc",
                                            }}
                                          >
                                            <input
                                              type="checkbox"
                                              className="subparent_checkbox"
                                              name="sub_parent_menu"
                                              defaultChecked={
                                                child.Active == 1 ? true : false
                                              }
                                              value={child.MenuId}
                                              onChange={(e) =>
                                                changeChild(tab, c, child, e)
                                              }
                                              onClick={(e) =>
                                                changeChild(tab, c, child, e)
                                              }
                                            />
                                            <Accordion.Toggle
                                              as={Button}
                                              variant="link"
                                              eventKey={child.MenuId}
                                              style={{
                                                fontSize: "18px",
                                                color: "#000",
                                              }}
                                            >
                                              {child.MenuName}
                                            </Accordion.Toggle>
                                          </div>
                                          <Accordion.Collapse
                                            eventKey={child.MenuId}
                                          >
                                            <div className="card-body">
                                              <ul className="list-group child_action">
                                                {child.ChildAction &&
                                                  child.ChildAction.map(
                                                    (action, indx) => (
                                                      <li
                                                        className="list-group-item"
                                                        key={indx}
                                                        style={{
                                                          backgroundColor:
                                                            "lightgreen",
                                                        }}
                                                      >
                                                        <input
                                                          type="checkbox"
                                                          className="childaction_checkbox"
                                                          value={action.Active}
                                                          defaultChecked={
                                                            action.Active == 1
                                                              ? true
                                                              : false
                                                          }
                                                          name="child_action"
                                                          ref={register}
                                                          onChange={(e) =>
                                                            changeChildAction(
                                                              tab,
                                                              c,
                                                              child,
                                                              action,
                                                              e
                                                            )
                                                          }
                                                          onClick={(e) =>
                                                            changeChildAction(
                                                              tab,
                                                              c,
                                                              child,
                                                              action,
                                                              e
                                                            )
                                                          }
                                                        />
                                                        <label>
                                                          {action.ActionName}
                                                        </label>
                                                      </li>
                                                    )
                                                  )}
                                              </ul>
                                              {child.Sub_Child &&
                                                child.Sub_Child.map(
                                                  (sub_child, idxe) => (
                                                    <Accordion
                                                      key={idxe}
                                                      defaultActiveKey={0}
                                                    >
                                                      <div
                                                        className="card"
                                                        style={{
                                                          backgroundColor:
                                                            "lightblue",
                                                        }}
                                                      >
                                                        <div className="sub_child card-header">
                                                          <input
                                                            type="checkbox"
                                                            name="sub_child_menu"
                                                            className="subchild_checkbox"
                                                            defaultChecked={
                                                              sub_child.Active ==
                                                              1
                                                                ? true
                                                                : false
                                                            }
                                                            value={
                                                              sub_child.MenuId
                                                            }
                                                            onChange={(e) =>
                                                              changeSubChild(
                                                                tab,
                                                                c,
                                                                child,
                                                                sub_child,
                                                                e
                                                              )
                                                            }
                                                            onClick={(e) =>
                                                              changeSubChild(
                                                                tab,
                                                                c,
                                                                child,
                                                                sub_child,
                                                                e
                                                              )
                                                            }
                                                          />
                                                          <Accordion.Toggle
                                                            as={Button}
                                                            variant="link"
                                                            eventKey={
                                                              sub_child.MenuId
                                                            }
                                                            style={{
                                                              fontSize: "18px",
                                                              color: "#000",
                                                            }}
                                                          >
                                                            {sub_child.MenuName}
                                                          </Accordion.Toggle>
                                                        </div>
                                                        <Accordion.Collapse
                                                          eventKey={
                                                            sub_child.MenuId
                                                          }
                                                        >
                                                          <div className="card-body">
                                                            <ul className="list-group subchild_action">
                                                              {sub_child.Sub_ChildAction &&
                                                                sub_child.Sub_ChildAction.map(
                                                                  (
                                                                    action,
                                                                    indx
                                                                  ) => (
                                                                    <li
                                                                      className="list-group-item "
                                                                      key={indx}
                                                                      style={{
                                                                        backgroundColor:
                                                                          "lightgreen",
                                                                      }}
                                                                    >
                                                                      <input
                                                                        type="checkbox"
                                                                        className="subchildaction_checkbox"
                                                                        value={
                                                                          action.Menu_MenuActionId
                                                                        }
                                                                        defaultChecked={
                                                                          action.Active ==
                                                                          1
                                                                            ? true
                                                                            : false
                                                                        }
                                                                        onChange={(
                                                                          e
                                                                        ) =>
                                                                          changeSubChildAction(
                                                                            tab,
                                                                            c,
                                                                            child,
                                                                            sub_child,
                                                                            action,
                                                                            e
                                                                          )
                                                                        }
                                                                        onClick={(
                                                                          e
                                                                        ) =>
                                                                          changeSubChildAction(
                                                                            tab,
                                                                            c,
                                                                            child,
                                                                            sub_child,
                                                                            action,
                                                                            e
                                                                          )
                                                                        }
                                                                        name="sub_child_action"
                                                                      />
                                                                      <Label>
                                                                        {
                                                                          action.ActionName
                                                                        }
                                                                      </Label>
                                                                    </li>
                                                                  )
                                                                )}
                                                            </ul>
                                                          </div>
                                                        </Accordion.Collapse>
                                                      </div>
                                                    </Accordion>
                                                  )
                                                )}
                                            </div>
                                          </Accordion.Collapse>
                                        </div>
                                      </Accordion>
                                    ))}
                                </div>
                              </Accordion.Collapse>
                            </div>
                          </Accordion>
                        ))}
                    </div>
                  </Accordion.Collapse>
                </div>
              </Accordion>
            ))
          ) : (
            <LoaderBar />
          )}
        </form>
      )}
    </Fragment>
  );
}

export default UserMenuPermissionList;
