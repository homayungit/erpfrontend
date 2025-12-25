import React, { useEffect, useState, createRef } from 'react'
import classNames from 'classnames'
import {
  CRow,
  CCol,
  CCard,
  CCardHeader,
  CCardBody,
  CDataTable,
  CButton,
  CBadge,
  CCollapse
} from '@coreui/react'
import { rgbToHex } from '@coreui/utils'
import { DocsLink } from 'src/reusable'



const Colors = () => {
  const usersData = [
    {
      username: "Samppa Nori",
      registered: "1325372400000",
      role: "Member",
      status: "Active"
    },
    {
      username: "Estavan Lykos",
      registered: "1328050800000",
      role: "Staff",
      status: "Banned"
    },
    {
      username: "Chetan Mohamed",
      registered: "1328050800000",
      role: "Admin",
      status: "Inactive"
    },
    {
      username: "Derick Maximinus",
      registered: "1330556400000",
      role: "Member",
      status: "Pending"
    },
    {
      username: "Friderik Dávid",
      registered: "1327100400000",
      role: "Staff",
      status: "Active"
    },
    {
      username: "Yiorgos Avraamu",
      registered: "1325372400000",
      role: "Member",
      status: "Active"
    },
    {
      username: "Avram Tarasios",
      registered: "1328050800000",
      role: "Staff",
      status: "Banned",
      _classes: "table-success"
    },
    {
      username: "Quintin Ed",
      registered: "1328050800000",
      role: "Admin",
      status: "Inactive"
    },
    {
      username: "Enéas Kwadwo",
      registered: "1330556400000",
      role: "Member",
      status: "Pending"
    },
    {
      username: "Agapetus Tadeáš",
      registered: "1327100400000",
      role: "Staff",
      status: "Active"
    },
    {
      username: "Carwyn Fachtna",
      registered: "1325372400000",
      role: "Member",
      status: "Active",
      _classes: "table-success"
    },
    {
      username: "Nehemiah Tatius",
      registered: "1328050800000",
      role: "Staff",
      status: "Banned"
    },
    {
      username: "Ebbe Gemariah",
      registered: "1328050800000",
      role: "Admin",
      status: "Inactive"
    },
    {
      username: "Eustorgios Amulius",
      registered: "1330556400000",
      role: "Member",
      status: "Pending"
    },
    {
      username: "Leopold Gáspár",
      registered: "1327100400000",
      role: "Staff",
      status: "Active"
    },
    {
      username: "Pompeius René",
      registered: "1325372400000",
      role: "Member",
      status: "Active"
    },
    {
      username: "Paĉjo Jadon",
      registered: "1328050800000",
      role: "Staff",
      status: "Banned"
    },
    {
      username: "Micheal Mercurius",
      registered: "1328050800000",
      role: "Admin",
      status: "Inactive"
    },
    {
      username: "Ganesha Dubhghall",
      registered: "1330556400000",
      role: "Member",
      status: "Pending"
    },
    {
      username: "Hiroto Šimun",
      registered: "1327100400000",
      role: "Staff",
      status: "Active"
    },
    {
      username: "Vishnu Serghei",
      registered: "1325372400000",
      role: "Member",
      status: "Active"
    },
    {
      username: "Zbyněk Phoibos",
      registered: "1328050800000",
      role: "Staff",
      status: "Banned"
    },
    {
      username: "Einar Randall",
      registered: "1328050800000",
      role: "Admin",
      status: "Inactive",
      _classes: "table-danger"
    },
    {
      username: "Félix Troels",
      registered: "1332284400000",
      role: "Staff",
      status: "Active"
    },
    {
      username: "Aulus Agmundr",
      registered: "1325372400000",
      role: "Member",
      status: "Pending"
    }
  ];
  const [startDate, setStartDate] = useState(1326240000000);
  const [endDate, setEndDate] = useState(1330300800000);

  const filteredDateItems = usersData.filter(item => {
    return item.registered >= startDate && item.registered <= endDate;
  });
  return(
    <CCard className="p-5">
    <CDataTable
      items={filteredDateItems}
      fields={[
        "username",
        { key: "registered", _style: { minWidth: "400px" } },
        "role",
        "status"
      ]}
      columnFilter
      tableFilter={{ label: "Table filter:", placeholder: "type..." }}
      sorter
      sorterValue={{ column: "registered", asc: true }}
      hover
      pagination
      scopedSlots={{
        registered: ({ registered }) => {
          return <td>{new Date(Number(registered)).toLocaleDateString()}</td>;
        }
      }}
      columnFilterSlot={{
        registered: (
          <>
            From:{" "}
            <input
              type="date"
              value={new Date(startDate).toISOString().substr(0, 10)}
              onChange={e => setStartDate(new Date(e.target.value).getTime())}
              className="mr-2"
            />
            To:{" "}
            <input
              type="date"
              value={new Date(endDate).toISOString().substr(0, 10)}
              onChange={e => setEndDate(new Date(e.target.value).getTime())}
            />
          </>
        )
      }}
      columnHeaderSlot={{
        registered: <i>Custom Registered Header</i>
      }}
    />
  </CCard>
  );
}

export default Colors;
