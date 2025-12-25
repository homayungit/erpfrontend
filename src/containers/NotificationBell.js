import React, { useState, useEffect } from "react";
import { Bell, Border } from "react-bootstrap-icons"; // For icons
import { HubConnectionBuilder, LogLevel } from "@microsoft/signalr";
import { Dropdown, Badge } from "react-bootstrap";
import { ToastContainer, toast } from "react-toastify"; // Import react-toastify components
import "react-toastify/dist/ReactToastify.css"; // Import styles
import instance from "src/axios/axiosHeader";
import { Url_15_15 } from "src/config";

const NotificationBell = ({ User }) => {
  const [showDropdown, setShowDropdown] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [connectionStatus, setConnectionStatus] = useState("Disconnected");
  const [connectionId, setConnectionId] = useState(null); // To store the connection ID
  const [notificationCount, setNotificationsCount] = useState(0);

  // useEffect(() => {
  //   getUserWiseNotification(User);
  //   const connection = new HubConnectionBuilder()
  //     // .withUrl("https://localhost:44323/erpNotificationHub") // Adjust URL as needed
  //     .withUrl(`${Url_15_15}:30/erpNotificationHub`) // Adjust URL as needed

  //     .configureLogging(LogLevel.Information) // Enable logging for debugging
  //     .build();

  //   connection.onclose(() => setConnectionStatus("Disconnected"));
  //   connection.onreconnecting(() => setConnectionStatus("Reconnecting"));
  //   connection.onreconnected(() => setConnectionStatus("Connected"));
  //   let currentToastId = null;
  //   // Receive notifications from the server
  //   connection.on("ReceiveNotification", (data) => {
  //     const user = data.usersId.includes(parseInt(User));
  //     if (user) {
  //       var newNotification = {
  //         id: data.id,
  //         messages: data.messages,
  //         isRead: data.isRead,
  //         createdOn: data.createdOn,
  //       };
  //       setNotifications((prevNotifications) => [
  //         newNotification, // Place the new notification at the top
  //         ...prevNotifications,
  //       ]);
  //       setNotificationsCount((prevCount) => prevCount + 1);
  //       // Hide the previous toast if it exists
  //       if (currentToastId) {
  //         toast.dismiss(currentToastId);
  //       }

  //       // Show the new toast notification and store its ID
  //       currentToastId = toast.info(data.messages, {
  //         style: {
  //           background: "#2196F3",
  //           color: "#FFFFFF",
  //         },
  //       });
  //     }
  //   });

  //   // Retrieve the connection ID from the server
  //   connection.on("ReceiveConnectionId", (id) => {
  //     setConnectionId(id);
  //   });

  //   // Start the connection and handle errors
  //   connection
  //     .start()
  //     .then(() => {
  //       setConnectionStatus("Connected");
  //       // Optionally request the connection ID from the server
  //       return connection.invoke("GetConnectionId");
  //     })
  //     .then((id) => {
  //       console.log("Connection ID: ", id);
  //       setConnectionId(id);
  //     })
  //     .catch((err) => {
  //       setConnectionStatus("Disconnected");
  //       console.error("Error while starting connection: ", err);
  //     });

  //   return () => {
  //     connection.stop();
  //   };
  // }, []);

  const getUserWiseNotification = async (userid) => {
    await instance
      .post(`UserInfos/getUserWiseNotification/${userid}`)
      .then((res) => {
        var data = JSON.parse(res.data.res);
        if (data) {
          setNotifications(data);
          setNotificationsCount(data.length);
        }
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const updateNotificationRead = async (userid, notiId) => {
    debugger;
    await instance
      .post(`UserInfos/NotificationStatusUpdate/${userid}/${notiId}`)
      .then((res) => {
        var data = res.data.res;
      })
      .catch((error) => {
        console.log(error);
      });
  };

  const handleBellClick = () => {
    setShowDropdown(!showDropdown);
  };
  const notificationClick = (notificationId, userId) => {
    notifications.forEach((element) => {
      if (element.id === notificationId && element.isRead !== 1) {
        element.isRead = 1;
        //call axios for save it
        debugger;
        updateNotificationRead(userId, notificationId);
        setNotificationsCount((prevCount) => prevCount - 1);
      }
    });
    setNotifications((prevNotifications) => [...prevNotifications]);
  };

  return (
    <>
      <Dropdown
        onClick={handleBellClick}
        show={showDropdown}
        style={{ cursor: "pointer" }}
      >
        <Dropdown.Toggle variant="link" id="notification-bell">
          <Bell size={24} />
          {notifications.length > 0 && notificationCount > 0 && (
            <Badge
              bg="danger"
              pill
              style={{ background: "lightcoral", fontSize: "small" }}
            >
              {notificationCount}
            </Badge>
          )}
        </Dropdown.Toggle>

        <Dropdown.Menu
          style={{
            maxHeight: "500px",
            width: "400px",
            overflowY: "auto",
            backgroundColor: "#ffffff",
            borderRadius: "8px",
            boxShadow: "0 2px 10px rgba(0, 0, 0, 0.1)",
            padding: "10px",
            zIndex: 1000,
          }}
        >
          {notifications.length === 0 ? (
            <Dropdown.ItemText
              style={{
                color: "#999999",
                textAlign: "center",
                padding: "10px 0",
              }}
            >
              No notifications
            </Dropdown.ItemText>
          ) : (
            notifications.map((notification, index) => (
              <Dropdown.Item
                key={index}
                style={{
                  padding: "10px 15px",
                  cursor: "pointer",
                  transition: "background-color 0.2s",
                  borderRadius: "4px",
                  wordWrap: "break-word", // Break long words
                  overflow: "hidden", // Hide overflow
                  whiteSpace: "normal", // Allow text to wrap
                  border: "solid 2px black", // Correctly added border
                  margin: "5px 0", // Add some space between items
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#f1f1f1";
                  e.currentTarget.style.borderColor = "#007bff"; // Change border color on hover
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.borderColor = "black"; // Revert border color
                }}
                onClick={(e) => {
                  notificationClick(notification.id, parseInt(User));
                }}
              >
                <div>
                  <div
                    style={{
                      color: notification.isRead === 1 ? "green" : "#000", // Black text for read, white for unread
                      borderRadius: "5px",
                    }}
                  >
                    {notification.messages}
                  </div>
                  <small
                    style={{
                      color: "#999999",
                      marginTop: "5px",
                      display: "block",
                      textAlign: "right", // Align text to the right
                      color: "blue",
                      fontSize: "10 px",
                      fontWeight: "bold",
                    }}
                  >
                    {notification.createdOn}
                  </small>
                </div>
              </Dropdown.Item>
            ))
          )}
        </Dropdown.Menu>
      </Dropdown>

      {/* ToastContainer is necessary to display the toasts */}
      {/* <ToastContainer /> */}
    </>
  );
};

export default NotificationBell;
