const NotificationList = ({ notifications }) => {
  return (
    <div>
      <h2>Top Notifications</h2>

      {notifications.length === 0 ? (
        <p>No notifications found</p>
      ) : (
        notifications.map((notification) => (
          <div
            key={notification.ID}
            style={{
              border: "1px solid gray",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{notification.Type}</h3>

            <p>{notification.Message}</p>

            <small>{notification.Timestamp}</small>
          </div>
        ))
      )}
    </div>
  );
};

export default NotificationList;