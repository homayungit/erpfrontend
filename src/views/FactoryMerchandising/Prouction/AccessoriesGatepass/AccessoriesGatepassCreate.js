import React, { useState, useEffect, useContext } from "react";
import GlobalValue from "src/GlobalValue";
import ToastLoad from "src/reusable/ToastLoad";
import AccessoriesGatepass from "../MerchantSampleRequisiton/components/AccessoriesGatepass";

function AccessoriesGatepassCreate() {
  const globalValue = useContext(GlobalValue);

  const [accessoriesData, setAccessoriesData] = useState([]);
  const [accessoriesTotal, setAccessoriesTotal] = useState(0);
  const [showModalProp, setShowModalProp] = useState(false);
  const [hasAccessories, setHasAccessories] = useState(false);
  const [gatePass, setGatePass] = useState(null);
  const [companyOption, setCompanyOption] = useState([]);
  const [selectedCompany, setSelectedCompany] = useState({
    label: "",
    value: "",
  });

  const [buyerOption, setBuyerOption] = useState();
  const [selectedBuyer, setSelectedBuyer] = useState({ label: "", value: "" });

  const [season, setSeason] = useState([]);
  const [selectedSeason, setSelectedSeason] = useState({
    label: "",
    value: "",
  });
  const [styleOption, setStyleOption] = useState([]);
  const [selectedStyle, setSelectedStyle] = useState({
    label: "",
    value: "",
  });

  const [nameOfToOption, setNameOfToOption] = useState();
  const [selectedNameOfTo, setSelectedNameOfTo] = useState({
    label: "",
    value: "",
  });

  const [addressOption, setAddressOption] = useState();
  const [selectedAddress, setSelectedAddress] = useState({
    label: "",
    value: "",
  });

  const [attentionOption, setAttentionOption] = useState();
  const [selectedAttention, setSelectedAttention] = useState({
    label: "",
    value: "",
  });

  const [refMobileOption, setRefMobileOption] = useState();
  const [selectedRefMobile, setSelectedRefMobile] = useState({
    label: "",
    value: "",
  });
  const [userList, setUserList] = useState([]);
  const [selectedUser, setSelectedUser] = useState({
    label: "",
    value: "",
  });
  const [date, setDate] = useState(null);
  const [receivedData, setReceivedData] = useState(null);

  const handleDataFromChild = (data) => {
    debugger;
    // Process the data received from the child component
    console.log("Data received from child:", data);
    const fromChildComponent = {
      address: "222",
      attention: "Abu Hanif",
      buydateid: 0,
      buydatename: "",
      buyerid: "26",
      buyername: "DECATHLON",
      companyid: 1,
      companyname: "SSL",
      date: "2024-01-17",
      gatepass: "GP-3279-16480",
      itemcolorid: 0,
      itemcolorname: "",
      itemgroupid: 0,
      itemgroupname: "",
      nameofto: "Almacen De Muestras",
      refmobile: "0135241265",
      refuser: 1,
      seasonid: "1172",
      seasonname: "AW-23",
      styleid: "107",
      stylename: "340673",
    };
    setReceivedData(data);
  };

  return (
    <>
      <ToastLoad />
      <AccessoriesGatepass
        setAccessoriesData={setAccessoriesData}
        accessoriesData={accessoriesData}
        accessoriesTotal={accessoriesTotal}
        setAccessoriesTotal={setAccessoriesTotal}
        setShowModalProp={setShowModalProp}
        setHasAccessories={setHasAccessories}
        gatepass={gatePass}
        selectedcompany={selectedCompany}
        selectedbuyer={selectedBuyer}
        selectedseason={selectedSeason}
        selectedstyle={selectedStyle}
        selectednameofto={selectedNameOfTo}
        selectedaddress={selectedAddress}
        selectedattention={selectedAttention}
        selectedrefmobile={selectedRefMobile}
        selecteduser={selectedUser}
        sampledate={date}
        fromsamplepage={false}
        sendDataToParent={handleDataFromChild}
      />
    </>
  );
}
export default AccessoriesGatepassCreate;
