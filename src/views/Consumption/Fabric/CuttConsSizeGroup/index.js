// CuttConsSizeGroup Module - Index File
// This module provides CRUD operations for Cutting Consumption Size Groups

export { default as CuttConsSizeGroupList } from './CuttConsSizeGroupList';
export { default as CreateCuttConsSizeGroup } from './CreateCuttConsSizeGroup';
export { default as EditCuttConsSizeGroup } from './EditCuttConsSizeGroup';

// Module Information
export const moduleInfo = {
  name: "CuttConsSizeGroup",
  version: "1.0.0",
  description: "Cutting Consumption Size Group Management",
  author: "ERP System",
  routes: {
    list: "/consumption/fabric/cutt-cons-size-group/list",
    create: "/consumption/fabric/cutt-cons-size-group/create",
    edit: "/consumption/fabric/cutt-cons-size-group/edit/:id"
  },
  permissions: [
    "CuttConsSizeGroupList",
    "CreateCuttConsSizeGroup", 
    "EditCuttConsSizeGroup"
  ],
  database: {
    table: "CuttConsSizeGroup",
    fields: [
      { name: "Id", type: "int identity(1,1)", primaryKey: true },
      { name: "SizeGroupName", type: "nvarchar(200)" },
      { name: "Active", type: "int", default: 0 }
    ]
  }
};