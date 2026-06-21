import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import "../styles/dashboard.css";

const Dashboard = () => {
  const [dashboardData, setDashboardData] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("desc");
  const [page, setPage] = useState(1);

  const navigate = useNavigate();

  useEffect(() => {
    getData();
  }, []);

  const getData = async (
    searchValue = search,
    sortValue = sort
  ) => {
    const token = Cookies.get("jwt_token");

    const url =
      `https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals?search=${searchValue}&sort=${sortValue}`;

    const response = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const data = await response.json();

    setDashboardData(data.data);
  };

  const copyText = text => {
    navigator.clipboard.writeText(text);
    alert("Copied");
  };

  const onSearchChange = e => {
    const value = e.target.value;

    setSearch(value);
    setPage(1);

    getData(value, sort);
  };

  const onSortChange = e => {
    const value = e.target.value;

    setSort(value);
    setPage(1);

    getData(search, value);
  };

  if (!dashboardData) {
    return <h1>Loading...</h1>;
  }

  const referrals = dashboardData.referrals || [];

  const perPage = 10;

  const totalPages = Math.ceil(
    referrals.length / perPage
  );

  const startIndex = (page - 1) * perPage;

  const endIndex = startIndex + perPage;

  const currentRows = referrals.slice(
    startIndex,
    endIndex
  );

  return (
    <>
      <Navbar />

      <div className="container">
        <h1>Referral Dashboard</h1>

        <p>
          Track your referrals, earnings, and partner activity
          in one place.
        </p>

        {/* Overview */}

        <div className="card">
          <h3>Overview</h3>

          <div className="metrics-grid">
            {dashboardData.metrics.map(item => (
              <div className="metric-box" key={item.id}>
                <h2>{item.value}</h2>
                <p>{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Service Summary */}

        <div className="card">
          <h3>Service summary</h3>

          <div className="metrics-grid">
            <div className="metric-box">
              <h4>SERVICE</h4>
              <p>{dashboardData.serviceSummary.service}</p>
            </div>

            <div className="metric-box">
              <h4>YOUR REFERRALS</h4>
              <p>{dashboardData.serviceSummary.yourReferrals}</p>
            </div>

            <div className="metric-box">
              <h4>ACTIVE REFERRALS</h4>
              <p>{dashboardData.serviceSummary.activeReferrals}</p>
            </div>

            <div className="metric-box">
              <h4>TOTAL REF. EARNINGS</h4>
              <p>{dashboardData.serviceSummary.totalRefEarnings}</p>
            </div>
          </div>
        </div>

        {/* Share Referral */}

        <div className="card">
          <h3>Refer friends and earn more</h3>

          <div className="share-row">
            <div>
              <p>Your Referral Link</p>

              <input
                readOnly
                value={dashboardData.referral.link}
              />

              <button
                onClick={() =>
                  copyText(dashboardData.referral.link)
                }
              >
                Copy
              </button>
            </div>

            <div>
              <p>Your Referral Code</p>

              <input
                readOnly
                value={dashboardData.referral.code}
              />

              <button
                onClick={() =>
                  copyText(dashboardData.referral.code)
                }
              >
                Copy
              </button>
            </div>
          </div>
        </div>

        {/* Referrals Table */}

        <div className="card">
          <h3>All referrals</h3>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "20px",
            }}
          >
            <input
              placeholder="Name or service..."
              value={search}
              onChange={onSearchChange}
            />

            <select
              value={sort}
              onChange={onSortChange}
            >
              <option value="desc">
                Newest first
              </option>

              <option value="asc">
                Oldest first
              </option>
            </select>
          </div>

          <table width="100%">
            <thead>
              <tr>
                <th>Name</th>
                <th>Service</th>
                <th>Date</th>
                <th>Profit</th>
              </tr>
            </thead>

            <tbody>
              {currentRows.map(item => (
                <tr
                  key={item.id}
                  style={{ cursor: "pointer" }}
                  onClick={() =>
                    navigate(`/referral/${item.id}`)
                  }
                >
                  <td>{item.name}</td>

                  <td>{item.serviceName}</td>

                  <td>
                    {item.date.replaceAll("-", "/")}
                  </td>

                  <td>
                    {new Intl.NumberFormat(
                      "en-US",
                      {
                        style: "currency",
                        currency: "USD",
                        maximumFractionDigits: 0,
                      }
                    ).format(item.profit)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <br />

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <p>
              Showing {startIndex + 1}–
              {Math.min(endIndex, referrals.length)}
              {" "}of {referrals.length} entries
            </p>

            <div>
              <button
                disabled={page === 1}
                onClick={() =>
                  setPage(page - 1)
                }
              >
                Previous
              </button>

              {[...Array(totalPages)].map(
                (_, index) => (
                  <button
                    key={index}
                    onClick={() =>
                      setPage(index + 1)
                    }
                  >
                    {index + 1}
                  </button>
                )
              )}

              <button
                disabled={page === totalPages}
                onClick={() =>
                  setPage(page + 1)
                }
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;