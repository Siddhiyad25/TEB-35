import { useEffect, useState } from "react";
import NotificationList from "./components/NotificationList";
import { fetchNotifications } from "./services/api";
import { sortNotifications } from "./utils/priority";

function App() {
  const [notifications, setNotifications] = useState([]);

  // stage 2 states
  const [filterType, setFilterType] = useState("All");
  const [limit, setLimit] = useState(5);
  const [page, setPage] = useState(1);

  // load notifications
  const loadNotifications = async () => {
    try {
      const data = await fetchNotifications();

      const sortedData =
        sortNotifications(data);

      setNotifications(sortedData);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    loadNotifications();

    // efficient update
    const interval = setInterval(() => {
      loadNotifications();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // filtering
  const filteredNotifications =
    filterType === "All"
      ? notifications
      : notifications.filter(
          (item) => item.Type === filterType
        );

  // pagination
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;

  const paginatedNotifications =
    filteredNotifications.slice(
      startIndex,
      endIndex
    );

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
      }}
    >
      <h1>Campus Notification System</h1>

      {/* filter section */}
      <div style={{ marginBottom: "20px" }}>
        {/* notification type */}
        <label>Type: </label>

        <select
          value={filterType}
          onChange={(e) => {
            setFilterType(e.target.value);
            setPage(1);
          }}
        >
          <option value="All">All</option>
          <option value="Placement">
            Placement
          </option>
          <option value="Result">Result</option>
          <option value="Event">Event</option>
        </select>

        {/* limit */}
        <label style={{ marginLeft: "20px" }}>
          Limit:
        </label>

        <select
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setPage(1);
          }}
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
        </select>
      </div>

      {/* notifications */}
      <NotificationList
        notifications={paginatedNotifications}
      />

      {/* pagination buttons */}
      <div style={{ marginTop: "20px" }}>
        <button
          onClick={() =>
            setPage(page - 1)
          }
          disabled={page === 1}
        >
          Previous
        </button>

        <span style={{ margin: "0 15px" }}>
          Page {page}
        </span>

        <button
          onClick={() =>
            setPage(page + 1)
          }
          disabled={
            endIndex >=
            filteredNotifications.length
          }
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
