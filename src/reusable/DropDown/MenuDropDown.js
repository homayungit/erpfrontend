import React, { Component } from 'react'
import { Fragment } from 'react'
import Select from 'react-select';


const CustomClearText = () => 'clear all';
const ClearIndicator = props => {
  const {
    children = <CustomClearText />,
    getStyles,
    innerProps: { ref, ...restInnerProps },
  } = props;
  return (
    <div
      {...restInnerProps}
      ref={ref}
      style={getStyles('clearIndicator', props)}
    >
      <div style={{ padding: '0px 5px' }}>{children}</div>
    </div>
  );
};

const ClearIndicatorStyles = (base, state) => ({
  ...base,
  cursor: 'pointer',
  color: state.isFocused ? 'blue' : 'black',
});

function MenuDropDown({ defaultValue, onChange, isMulti }) {

  const options = [
    { value: 'chocolate', label: 'Chocolate' },
    { value: 'strawberry', label: 'Strawberry' },
    { value: 'vanilla', label: 'Vanilla' }
  ];
  const menuAction = [

    {
      label: "Create New",
      value: 1
    },
    {
      label: "Save",
      value: 2
    },
    {
      label: "Edit",
      value: 3
    },
    {
      label: "Delete",
      value: 4
    }

  ];

  return (
    <Fragment>
      <Select isMulti={isMulti} name="menu" options={options} onChange={onChange} defaultValue={defaultValue} />

      <div className="row form-group">
        <label className="col-md-4  control-label">Menu Action</label>
        <div className="col-md-8 ">
          <Select

            closeMenuOnSelect={false}
            components={{ ClearIndicator }}
            styles={{ clearIndicator: ClearIndicatorStyles }}
            defaultValue={[menuAction[1], menuAction[2]]}
            isMulti
            options={menuAction}
            ref={register}
          />
          {errors.menupositionid && <span style={{ color: "hotpink" }}>{errors.menupositionid.message}</span>}
        </div>
      </div>
    </Fragment>
  )
}

export default React.memo(MenuDropDown);
