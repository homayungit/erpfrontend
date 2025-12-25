import { yupResolver } from '@hookform/resolvers/yup';
import React, { useContext, useState } from 'react';
import { Accordion, Card, Badge, ListGroup, ListGroupItem, useAccordionToggle } from 'react-bootstrap';
import { Controller, useForm } from 'react-hook-form';
import * as Yup from 'yup';
import AsyncSelect from 'react-select/async';
import instance from 'src/axios/axiosHeader';
import '../usermenupermission/UserMenu.css';
import $ from "jquery";
import { func } from 'prop-types';
import { Fragment } from 'react';
import GlobalValue from 'src/GlobalValue';
import ToastLoad from 'src/reusable/ToastLoad';
import { toast } from 'react-toastify';
import { Typography } from '@material-ui/core';
import { ErrorMessage } from "@hookform/error-message";

function UserMenuPermission() {

  const globalValue = useContext(GlobalValue);
  //-------Scripts for checkbox parent-child

  $(".checkboxAll input").on('click', function () {
    var ths = $(this);
    if (ths.prop('checked')) {
      $('.menu_collapse').find(':checkbox').each(function () {
        $(this).prop('checked', true);
      });

    } else {
      $('.menu_collapse').find(':checkbox').each(function () {
        $(this).prop('checked', false);
      });
    }
  });
  $(".mainparent input").on('click', function () {
    var _mainparent = $(this);

    var child_header = _mainparent.parent().next().find('.cards-header');

    var parentinput = $(this).parent().next().find('.parent');

    var sub_childinput = $(this).parent().next().find('.sub_child');

    var nextli = $(this).parent().next().find('ul').children();

    //var superparentinput = $(this).parent().next().find('.parent');

    //console.log(superparentinput);
    if (_mainparent.prop('checked')) {


      parentinput.each(function () {
        $(this).children().prop('checked', true);
      });
      parentinput.each(function () {
        $(this).children().prop('checked', true);
      });
      sub_childinput.each(function () {
        $(this).children().prop('checked', true);
      });
      nextli.each(function () {
        $(this).children().prop('checked', true);
      });
      child_header.each(function () {
        $(this).children().prop('checked', true);
      });
    }
    else {
      //console.log('parent un checked');

      parentinput.each(function () {
        $(this).children().prop('checked', false);
      });
      child_header.each(function () {
        $(this).children().prop('checked', false);
      });
      sub_childinput.each(function () {
        $(this).children().prop('checked', false);
      });

      nextli.each(function () {
        $(this).children().prop('checked', false);
      });
    }
  });

  $(".parent input").on('click', function () {
    var _parent = $(this);
    var mainparent = _parent.parent().parent().find('.cards-header');
    var mainparentinput = $(this).parent().parent().parent().parent().parent().parent().parent().find('.mainparent').children();

    var parentinput = $(this).parent().next().find('.parent').children();

    var sub_childinput = $(this).parent().next().children().find('.sub_child');

    var nextli = $(this).parent().next().find('ul').children();
    //console.log(nextli);

    // console.log(parentinput);
    if (_parent.prop('checked')) {

      mainparentinput.prop('checked', true);

      mainparent.each(function () {
        $(this).children().prop('checked', true);
      });
      parentinput.each(function () {
        $(this).children().prop('checked', true);
      });


      // sub_childinput.each(function () {
      //   $(this).children().prop('checked', true);
      // });

      nextli.each(function () {
        $(this).children().prop('checked', true);
      });

    }
    else {
      var parent_count = $('.parent_checkbox:checked').length;


      var status = true;

      _parent.each(function () {
        if (_parent.prop('checked'))
          status = false;
      });
      sub_childinput.each(function () {
        $(this).children().prop('checked', false);
      });
      nextli.each(function () {
        $(this).children().prop('checked', false);
      });
      mainparent.each(function () {
        $(this).children().prop('checked', false);
      });
      //console.log(mainparentinput);
      if (status && parent_count == 0) mainparentinput.prop('checked', false);
      // if (status && parent_count==0 ) parentinput.prop('checked', false);
    }
  });


  $(".child input").on('click', function () {
    var ths = $(this);

    var mainparentinput = $(this).parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().find('.mainparent').children();

    var parentinput = $(this).parent().parent().parent().parent().parent().parent().find('.parent').children();

    var sub_childinput = $(this).parent().next().children().find('.sub_child');

    var nextli = $(this).parent().next().find('ul').children();
    //console.log(mainparentinput);
    if (ths.prop('checked')) {
      //console.log('parent checked');
      mainparentinput.prop('checked', true);

      parentinput.prop('checked', true);

      sub_childinput.each(function () {
        $(this).children().prop('checked', true);
      });

      nextli.each(function () {
        $(this).children().prop('checked', true);
      });

    }
    else {
      // console.log('subparent un checked');

      var status = true;

      var subparent_count = $(this).closest('.accordion').siblings().find('.subparent_checkbox:checked').length;
      var parent_count = $(this).closest('.menu_collapse').find('.parent').siblings().find('.subparent_checkbox:checked').length;


      //console.log('subparentcount:',subparent_count,'parentcount:',parent_count);
      ths.each(function () {
        if (ths.prop('checked'))
          status = false;
      });

      sub_childinput.each(function () {
        $(this).children().prop('checked', false);
      });
      nextli.each(function () {
        $(this).children().prop('checked', false);
      });
      if (status && subparent_count == 0) {
        parentinput.prop('checked', false);

      }

      if (status && parent_count == 0) {
        mainparentinput.prop('checked', false);
      }
    }
  });

  $(".sub_child input").on('click', function () {

    var _sub_child = $(this);
    var mainparent = $(this).closest('div').parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().prev().children();

    var parent = $(this).closest('div').parent().parent().parent().parent().parent().parent().parent().parent().prev().children();

    var childinput = $(this).closest('div').parent().parent().parent().parent().prev().children();
    //console.log(childinput);
    var nextli = $(this).parent().next().children().children().children();
    //console.log(mainparent);
    if (_sub_child.prop('checked')) {

      mainparent.prop('checked', true);
      parent.prop('checked', true);

      childinput.prop('checked', true);
      //console.log('sub_child checked');
      nextli.each(function () {
        // console.log('sub_child')
        $(this).children().prop('checked', true);
      });

    }
    else {
      var status = true;
      //console.log('sub_child un checked');
      var subchild_count = $('.subchild_checkbox:checked').length;


      _sub_child.each(function () {
        //console.log('unchecked subchild')
        if (_sub_child.prop('checked'))
          status = false;
      });

      nextli.each(function () {
        //console.log('list subchild')
        $(this).children().prop('checked', false);

      });

      if (status && subchild_count == 0) {
        mainparent.prop('checked', false);
        parent.prop('checked', false);
        childinput.prop('checked', false);
      }


      //if (status) parentinput.prop('checked', false);


    }
  });

  $(".subchild_action input").on('click', function () {

    var ths = $(this);
    var mainparent = ths.closest('div').parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().prev().children();
    var parent = ths.closest('div').parent().parent().parent().parent().parent().parent().parent().parent().parent().prev().children();
    var childinput = ths.closest('div').parent().parent().parent().parent().parent().prev().children();
    //console.log(mainparent)
    var sub_childinput = ths.closest('div').parent().prev().children();
    var sibblingsli = ths.closest('ul').find('li');




    if (ths.prop('checked')) {
      //console.log('child checked');
      mainparent.prop('checked', true);
      parent.prop('checked', true);
      childinput.prop('checked', true);
      sub_childinput.prop('checked', true);

    }
    else {

      var status = true;

      sibblingsli.each(function () {
        //console.log(lastCheckedCount);
        //console.log('subchild_action_list unchecked');
        if ($(this).children().prop('checked'))
          status = false;
      });

      var parent_count = ths.closest('div.subparent_cards').children().find('.subparent_checkbox:checked').length;
      var subchild_count = ths.closest('div').parent().parent().parent().parent().parent().find('.cards-body').children().find('.subchild_checkbox:checked').length;

      //console.log(parent_count)

      if (status && subchild_count == 0) {
        // mainparent.prop('checked', false);
        // parent.prop('checked', false);
        childinput.prop('checked', false);
      }
      if (status && subchild_count == 0 && parent_count == 0) {
        parent.prop('checked', false);
        mainparent.prop('checked', false);
      }

      if (status) sub_childinput.prop('checked', false);

    }
  });
  $(".parent_action input").on('click', function () {

    var ths = $(this);

    var superparent = ths.closest('.menu_collapse').children().children();

    //console.log(superparent)
    var mainparent = ths.closest('div').parent().prev().children();
    //var mainparent= ths.parent().children();


    var sibblingsli = ths.closest('ul').find('li');

    if (ths.prop('checked')) {
      //console.log('Subparent action checked');
      mainparent.prop('checked', true);
      superparent.prop('checked', true);



    }
    else {
      //console.log('Subparent action unchecked')
      var status = true;

      sibblingsli.each(function () {
        //console.log(lastCheckedCount);
        //console.log('subchild_action_list unchecked');
        if ($(this).children().prop('checked'))
          status = false;
      });


      if (status) mainparent.prop('checked', false);



      if (status) superparent.prop('checked', false);

    }
  });
  $(".child_action input").on('click', function () {

    var ths = $(this);
    var mainparent = ths.closest('div').parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().parent().prev().children();
    var parent = ths.closest('div').parent().parent().parent().parent().parent().parent().parent().parent().parent().prev().children();
    var childinput = ths.closest('div').parent().parent().parent().parent().parent().prev().children();
    //console.log(mainparent)
    var sub_childinput = ths.closest('div').parent().prev().children();
    var sibblingsli = ths.closest('ul').find('li');




    if (ths.prop('checked')) {
      //console.log('child checked');
      mainparent.prop('checked', true);
      parent.prop('checked', true);
      childinput.prop('checked', true);
      sub_childinput.prop('checked', true);

    }
    else {

      var status = true;
      var childaction_count = $('.childaction_checkbox:checked').length;
      var parent_count = ths.closest('div.subparent_cards').children().find('.subparent_checkbox:checked').length;
      //console.log(childaction_count, 'child_action') .siblings().find('.subparent_checkbox:checked').length
      //var parent_count = $(this).closest('.cards').siblings().find('.subparent_checkbox:checked').length;

      //console.log('parent_count', parent_count);

      sibblingsli.each(function () {
        //console.log(lastCheckedCount);
        //console.log('subchild_action_list unchecked');
        if ($(this).children().prop('checked'))
          status = false;
      });



      if (status && childaction_count == 0 && parent_count == 0) {
        childinput.prop('checked', false);
        mainparent.prop('checked', false);
        parent.prop('checked', false);
      }





      if (status) sub_childinput.prop('checked', false);

    }
  });

  //----------


  const [root, setroot] = useState([])
  const [selectedUser, setSelectedUser] = useState(null);
  const [actionArray, setactionArray] = useState({});
  const [isView, setisView] = useState(false);
  const loadUserOptions = () => {
    return instance.post("Common/GetDropDownUser").then(res => res.data.res);
  }
  const handleChangeUser = (value) => {
    console.log(value);
    setroot([]);
    var Id = value;
    instance.post(`UserInfos/UserWiseMenu/${
      encodeURIComponent(Id)}`)
      .then(res => setroot(JSON.parse(res.data.res)), setisView(true))
      .catch(error => console.log(error));
  }


  const [selectedId, setSelectedId] = useState({ username: "", id: "" });

  const schema = Yup.object().shape({
    id: Yup.object().shape({
      id: Yup.string().required("Please Select")
    })
  });
  const { register, handleSubmit, errors, control, reset } = useForm({
    mode: 'onTouched',
    resolver: yupResolver(schema, { stripUnknown: true, abortEarly: false })
  });


  // const onSubmit = async (data) => {

  //   setroot([]);
  //   var Id = data.id.id;
  //   await instance.post(`UserInfos/UserWiseMenu/${Id}`)
  //     .then(res => setroot(JSON.parse(res.data.res)),setisView(true))
  //     .catch(error => console.log(error));
  // }

  const onUpdate = async (e) => {
    e.preventDefault();
    //debugger;
    //setactionArray(root);

    var finalarray = [];
    if (root.length > 0) {
      for (let index = 0; index < root.length; index++) {
        const element = root[index];
        var array = { ...element, ...globalValue }
        finalarray.push(array);
      }

      console.log((finalarray));
      if (finalarray.length > 0) {
        await instance.post('Menu/UpdateMenuUserWise/', JSON.stringify(finalarray))
          .then(res => setisView(false), toast.success('Update Successfully'), reset())
          .catch(error => console.log(error));
      }
    }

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
    debugger;
    c.Active = e.target.checked ? 1 : 2;
    console.log(c.Active);
    checkedOrUnchecked(c.Sub_ParentAction, c.Active);
    checkedOrUnchecked_Child(c.Child, c.Active);

    tab.Active = c.Active;
    tab.Active = VerifiedActiveOrInActive(tab.Sub_Parent, tab.Active);
    //console.log('Sub_Parent',c);
    console.log('Sub_Parent', tab);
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
    sub_child.Active = VerifiedActiveOrInActive(sub_child.Sub_ChildAction, sub_child.Active);

    child.Active = sub_child.Active;
    child.Active = VerifiedActiveOrInActive(child.ChildAction, child.Active);

    c.Active = child.Active;
    c.Active = VerifiedActiveOrInActive(c.Child, c.Active);

    tab.Active = c.Active;
    tab.Active = VerifiedActiveOrInActive(tab.Sub_Parent, tab.Active);
    //console.log('SubChild-ac', tab);
  }
  function CheckCount(x, y) { return x == 0 ? y : 1; }

  function checkedOrUnchecked_SubParent(x, y) {
    //console.log('tab-SubParent',x); 
    if (x !== undefined)
      x.forEach(m => {
        m.Active = y;
        checkedOrUnchecked(m.Sub_ParentAction, m.Active);
        checkedOrUnchecked_Child(m.Child, m.Active);
      });
  }

  function checkedOrUnchecked_Child(x, y) {
    // console.log('tab-child',x); 
    if (x !== undefined)
      x.forEach(m => {
        m.Active = y;
        checkedOrUnchecked(m.ChildAction, m.Active);
        if (m.Sub_Child != undefined)
          m.Sub_Child.forEach(mm => {
            mm.Active = m.Active;
            //console.log('sub-child-mm',mm); 
            checkedOrUnchecked(mm.Sub_ChildAction, mm.Active);
          });
      });
  }

  function checkedOrUnchecked(x, y) {
    if (x !== undefined)
      x.forEach(m => { m.Active = y; });
  }
  function VerifiedActiveOrInActive(x, y) {
    return x !== undefined ? x.length > 0 ? CheckCount(x.filter(f => f.Active == 1).length, y) : y : y;
  }



  return (
    <Fragment>
      <ToastLoad />
      <form key={1} autoComplete="off">


        <div className="jumbotron">
          <div className="row form-group">
            <label className="col-md-2">User:</label>
            <div className="col-md-4 ">

              <Controller
                control={control}
                name="id"
                render={({ onChange, value, label, name, ref }) => (
                  <AsyncSelect
                    cacheOptions
                    defaultOptions
                    getOptionLabel={e => e.username}
                    getOptionValue={e => e.id}
                    loadOptions={loadUserOptions}
                    onChange={(val) =>
                      onChange(
                        (val.id, val.username),
                        handleChangeUser(val.id),
                        setSelectedId({
                          username: val.username,
                          id: val.id,
                        })
                      )
                    }
                    value={{
                      username: selectedId.username,
                      id: selectedId.id,
                    }}
                  />
                )}

              />


            </div>

          </div>
        </div>


      </form>


      <br />
      {isView == true &&
        <form key={2} onSubmit={handleSubmit(onUpdate)} >
          <div className="row">
            <div className="col-md-3 checkboxAll">
              <input type="checkbox" name='checkAll' style={{ marginLeft: '5px' }} />
              <label style={{ paddingLeft: '5px', fontWeight: 'bold' }}>Checked All</label>
            </div>

          </div>
          {root.map((tab, i) => (
            <Accordion key={i} defaultActiveKey={0} className='list-group' style={{ margin: '10px', color: '#fff', fontWeight: 'bold' }}>
              <div className='cards menu_collapse' style={{ maxWidth: '450px', backgroundColor: '#057A65' }}>
                <div className="mainparent cards-header" style={{ fontSize: '18px' }}>
                  <input type="checkbox" name='main_parent_menu' defaultChecked={tab.Active == 1 ? true : false} value={tab.MenuId} onChange={(e) => changeTab(tab, e)} onClick={(e) => changeTab(tab, e)} style={{ marginLeft: '5px' }} />
                  <Accordion.Toggle as={Typography} style={{ paddingLeft: '5px' }} variant="link" eventKey={tab.MenuId}>
                    {tab.MenuName}
                  </Accordion.Toggle>
                </div>
                <Accordion.Collapse eventKey={tab.MenuId} className='list-group-item' style={{ backgroundColor: '#057A65', fontSize: '15px' }}>
                  <div className='cards-body'>
                    <ul className="list-group parent_action">

                      {
                        tab.ParentAction && tab.ParentAction.map((parent_action, indx) => (
                          <li className="list-group-item" key={indx} style={{ backgroundColor: "#F85E06" }}>
                            <input type="checkbox" name='main_parent_menuaction' defaultChecked={parent_action.Active == 1 ? true : false} value={parent_action.MenuId} onChange={(e) => changeTabAction(tab, parent_action, e)} onClick={(e) => changeTabAction(tab, parent_action, e)} style={{ marginLeft: '5px' }} />
                            <label style={{ paddingLeft: '5px' }}>{parent_action.ActionName}</label>
                          </li>
                        ))
                      }
                    </ul >
                    {tab.Sub_Parent && tab.Sub_Parent.map((c, idx) => (
                      <Accordion key={idx} defaultActiveKey={0} className='list-group' style={{ margin: '10px', backgroundColor: '#C95EFB' }}  >
                        <div className="cards subparent_cards" >
                          <div className="parent cards-header" >
                            <input type="checkbox" className="parent_checkbox" name="parent_menu" defaultChecked={c.Active == 1 ? true : false} value={c.MenuId} onClick={(e) => changeSubParents(tab, c, e)} onChange={(e) => changeSubParents(tab, c, e)} style={{ marginLeft: '5px' }} />
                            <Accordion.Toggle as={Typography} style={{ paddingLeft: '5px' }} variant="link" eventKey={c.MenuId}>
                              {c.MenuName}
                            </Accordion.Toggle>
                          </div>
                          <Accordion.Collapse eventKey={c.MenuId} className='list-group-item' style={{ margin: '10px', backgroundColor: '#C95EFB' }}>
                            <div className='cards-body'>
                              <ul className="list-group parent_action">

                                {
                                  c.Sub_ParentAction && c.Sub_ParentAction.map((subparent_action, indx) => (
                                    <li className="list-group-item" key={indx} style={{ backgroundColor: "#F85E06" }}>
                                      <input type="checkbox" name='parent_menuaction' defaultChecked={subparent_action.Active == 1 ? true : false} value={subparent_action.MenuId} onChange={(e) => changeSub_ParentAction(tab, c, subparent_action, e)} onClick={(e) => changeSub_ParentAction(tab, c, subparent_action, e)} style={{ marginLeft: '5px' }} />
                                      <label style={{ paddingLeft: '5px' }}>{subparent_action.ActionName}</label>
                                    </li>
                                  ))
                                }
                              </ul >
                              {c.Child && c.Child.map((child, index) => (
                                <Accordion key={index} defaultActiveKey={0} className='list-group' style={{ margin: '10px' }}>
                                  <div className="cards" style={{ backgroundColor: "#03a0fc" }}>
                                    <div className="child cards-header" >
                                      <input type="checkbox" className="subparent_checkbox" name="sub_parent_menu" defaultChecked={child.Active == 1 ? true : false} value={child.MenuId} onChange={(e) => changeChild(tab, c, child, e)} onClick={(e) => changeChild(tab, c, child, e)} style={{ marginLeft: '5px' }} />
                                      <Accordion.Toggle as={Typography} style={{ paddingLeft: '5px' }} variant="link" eventKey={child.MenuId}>
                                        {child.MenuName}
                                      </Accordion.Toggle>
                                    </div>
                                    <Accordion.Collapse eventKey={child.MenuId} className='list-group-item'>
                                      <div className='cards-body'>
                                        <ul className="list-group child_action" >
                                          {
                                            child.ChildAction && child.ChildAction.map((action, indx) => (
                                              <li className="list-group-item" key={indx} style={{ backgroundColor: "#F85E06" }}>
                                                <input type="checkbox" className="childaction_checkbox" value={action.Active} defaultChecked={action.Active == 1 ? true : false} name="child_action" ref={register} onChange={(e) => changeChildAction(tab, c, child, action, e)} onClick={(e) => changeChildAction(tab, c, child, action, e)} style={{ marginLeft: '5px' }} />
                                                <label style={{ paddingLeft: '5px' }}>{action.ActionName}</label>
                                              </li>
                                            ))

                                          }
                                        </ul >
                                        {child.Sub_Child && child.Sub_Child.map((sub_child, idxe) => (
                                          <Accordion key={idxe} defaultActiveKey={0} className='list-group' style={{ margin: '10px' }}>
                                            <div className="cards" style={{ backgroundColor: "lightblue" }}>
                                              <div className="sub_child cards-header" >
                                                <input type="checkbox" name="sub_child_menu" className="subchild_checkbox" defaultChecked={sub_child.Active == 1 ? true : false} value={sub_child.MenuId} onChange={(e) => changeSubChild(tab, c, child, sub_child, e)} onClick={(e) => changeSubChild(tab, c, child, sub_child, e)} style={{ marginLeft: '5px' }} />
                                                <Accordion.Toggle as={Typography} style={{ paddingLeft: '5px' }} variant="link" eventKey={sub_child.MenuId}>
                                                  {sub_child.MenuName}
                                                </Accordion.Toggle>
                                              </div>
                                              <Accordion.Collapse eventKey={sub_child.MenuId} className='list-group-item'>
                                                <div className='cards-body'>
                                                  <ul className="list-group subchild_action">

                                                    {
                                                      sub_child.Sub_ChildAction && sub_child.Sub_ChildAction.map((action, indx) => (
                                                        <li className="list-group-item " key={indx} style={{ backgroundColor: "#F85E06" }}>
                                                          <input type="checkbox" className="subchildaction_checkbox" value={action.Menu_MenuActionId} defaultChecked={action.Active == 1 ? true : false} onChange={(e) => changeSubChildAction(tab, c, child, sub_child, action, e)} onClick={(e) => changeSubChildAction(tab, c, child, sub_child, action, e)} name='sub_child_action' style={{ marginLeft: '5px' }} />
                                                          <label style={{ paddingLeft: '5px' }}>{action.ActionName}</label>
                                                        </li>
                                                      ))
                                                    }
                                                  </ul >
                                                </div>
                                              </Accordion.Collapse>
                                            </div>
                                          </Accordion>
                                        ))}
                                      </div>
                                    </Accordion.Collapse>
                                  </div>
                                </Accordion>
                              )
                              )
                              }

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

          }
          <div className='row'>
            <div className="col-md-4">
              <ul className="list-inline m-0 pull-left">
                <li className="list-inline-item">
                  <button type="submit" className="btn btn-primary" data-toggle="tooltip" data-placement="top" title="Update" onClick={onUpdate}><i className="fa fa-floppy-o"></i> Update</button>
                </li>
              </ul>
            </div>
          </div>
        </form >

      }

    </Fragment >


  );
}

export default UserMenuPermission



