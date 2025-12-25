import React from 'react';
import { Dialog, DialogTitle } from '@material-ui/core';

const DialogDetails = props => {
  const { 
    isOpen = false, 
    onClose = () => {}, 
    title = 'My Dialog', 
    children, 
    ...rest 
  } = props;

  const handleClose = event => {
    onClose(event);
  };

  return (
    <Dialog onClose={handleClose} fullWidth={true} maxWidth={'lg'}   open={isOpen}>
      <DialogTitle style={{backgroundColor:'#CEFCB7'}}>{title}</DialogTitle>
      {children}
    </Dialog>
  );
}

export default DialogDetails;
