# CuttConsSizeGroup Module

## Overview
This module provides complete CRUD (Create, Read, Update, Delete) operations for managing Cutting Consumption Size Groups in the ERP system.

## Database Schema
```sql
CREATE TABLE CuttConsSizeGroup (
    Id int identity(1,1) NOT NULL PRIMARY KEY, 
    SizeGroupName nvarchar(200),
    Active int DEFAULT 0
)
```

## Components

### 1. CuttConsSizeGroupList.js
- **Purpose**: Display list of all size groups with filtering and pagination
- **Features**:
  - Column-wise filtering for all fields
  - Real-time search functionality
  - Pagination with server-side support
  - Edit and Delete actions
  - Status indicators (Active/Inactive)
  - Responsive DataTable design

### 2. CreateCuttConsSizeGroup.js
- **Purpose**: Create new size group records
- **Features**:
  - Form validation using Yup schema
  - React Hook Form integration
  - Real-time validation feedback
  - Loading states during submission
  - Guidelines and help text

### 3. EditCuttConsSizeGroup.js
- **Purpose**: Edit existing size group records
- **Features**:
  - Pre-populated form data
  - Data validation
  - Audit trail display (Created/Updated info)
  - Form reset functionality
  - Navigation between records

## Routes
- **List**: `/consumption/fabric/cutt-cons-size-group/list`
- **Create**: `/consumption/fabric/cutt-cons-size-group/create`
- **Edit**: `/consumption/fabric/cutt-cons-size-group/edit/:id`

## Permissions
- `CuttConsSizeGroupList` - View size group list
- `CreateCuttConsSizeGroup` - Create new size groups  
- `EditCuttConsSizeGroup` - Edit existing size groups

## API Integration (TODO)
Currently using static JSON data. Replace with actual API calls:

### Endpoints to implement:
```javascript
// GET: Fetch size groups with pagination and filtering
GET /api/CuttConsSizeGroup/GetAll

// POST: Create new size group
POST /api/CuttConsSizeGroup/Create

// PUT: Update existing size group
PUT /api/CuttConsSizeGroup/Update

// DELETE: Soft delete size group
DELETE /api/CuttConsSizeGroup/Delete/:id
```

### Expected API Response Format:
```json
{
  "res": "Success",
  "data": {
    "items": [
      {
        "id": 1,
        "sizeGroupName": "ADULT SIZE",
        "active": 1,
        "createdBy": "Admin",
        "createdDate": "2025-12-15T10:30:00",
        "updatedBy": "Admin", 
        "updatedDate": "2025-12-15T10:30:00"
      }
    ],
    "totalCount": 10
  }
}
```

## Features
- ✅ Complete CRUD operations
- ✅ Column-wise filtering
- ✅ Form validation
- ✅ Responsive design
- ✅ Loading states
- ✅ Error handling
- ✅ Consistent UI/UX with existing modules
- ✅ Pagination
- ✅ Search functionality
- ✅ Status management
- ✅ Audit trail

## Usage Example
```javascript
// Navigate to size group list
history.push('/consumption/fabric/cutt-cons-size-group/list');

// Create new size group
history.push('/consumption/fabric/cutt-cons-size-group/create');

// Edit existing size group
history.push('/consumption/fabric/cutt-cons-size-group/edit/1');
```

## Dependencies
- React
- React Router
- React Hook Form
- Yup (validation)
- React Data Table Component
- React Toastify
- Moment.js
- Font Awesome
- jQuery
- Bootstrap

## Architecture Compliance
This module follows the established ERP architecture patterns:
- Consistent folder structure
- Standard naming conventions
- Reusable components
- Global state management
- Permission-based access
- Responsive design patterns
- Error handling standards