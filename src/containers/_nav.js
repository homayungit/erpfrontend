import React from 'react';
import CIcon from '@coreui/icons-react';

const _nav = [
  {
    _tag: 'CSidebarNavItem',
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon name="cil-speedometer" customClasses="c-sidebar-nav-icon" />,

  },

  {
    _tag: 'CSidebarNavDropdown',
    name: 'Security',
    icon: 'cil-cursor',
    _children: [
      {
        _tag: 'CSidebarNavItem',
        name: 'User List',
        to: '/security/usermanagement/user-list',
      },
      {
        _tag: 'CSidebarNavItem',
        name: 'Menu Entry',
        to: '/security/menu/menu-list',
      },
      {
        _tag: 'CSidebarNavItem',
        name: 'Menu Permission',
        to: '/security/usermenupermission/user-menupermission',
      },
      {
        _tag: 'CSidebarNavItem',
        name: 'Role Entry',
        to: '/security/role/role-list',
      }
    ],
  },
  {
    _tag: 'CSidebarNavDropdown',
    name: 'Production Setup',
    icon: 'cil-cursor',
    _children: [
      {
        _tag: 'CSidebarNavItem',
        name: 'Buyer Entry',
        to: '/productionsetup/buyer/buyer-list',
      }
    ],
  },

  {
    _tag: 'CSidebarNavDropdown',
    name: 'Setup',
    icon: 'cil-cursor',
    _children: [
      {
        _tag: 'CSidebarNavItem',
        name: 'Company',
        to: '/setup/company/company-list',
      },
      {
        _tag: 'CSidebarNavItem',
        name: 'Unit',
        to: '/setup/unit/unit-list',
      },
      {
        _tag: 'CSidebarNavItem',
        name: 'Floor',
        to: '/setup/floor/floor-list',
      },
      {
        _tag: 'CSidebarNavItem',
        name: 'Line',
        to: '/setup/line/line-list',
      },
      {
        _tag: 'CSidebarNavItem',
        name: 'Department',
        to: '/setup/department/department-list',
      },
      {
        _tag: 'CSidebarNavItem',
        name: 'Details Table',
        to: '/setup/details/detail-list',
      },


    ],
  },
  {
    _tag: 'CSidebarNavDropdown',
    name: 'IE',
    icon: 'cil-cursor',
    _children: [
      {
        _tag: 'CSidebarNavItem',
        name: 'Process Bulletin',
        to: '/ie/processbulletin/processbulletin-list',
      },
    ],
  },
  {
    _tag: 'CSidebarNavDropdown',
    name: 'Production',
    icon: 'cil-cursor',
    _children: [
      {
        _tag: 'CSidebarNavItem',
        name: 'Production-Order',
        to: '/production/production-order/production-order-list',
      },
    ],
  },
  {
    _tag: 'CSidebarNavDivider',
    className: 'm-2'
  }
]

export default _nav
