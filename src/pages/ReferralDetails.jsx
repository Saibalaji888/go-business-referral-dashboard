import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";

const ReferralDetails = () => {
  const { id } = useParams();

  const [data, setData] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    getDetails();
  }, []);

  const getDetails = async () => {
    const token = Cookies.get("jwt_token");

    const response = await fetch(
      "https://v9fes04dwf.execute-api.eu-north-1.amazonaws.com/api/referrals",
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    const result = await response.json();

    if (!response.ok) {
      setNotFound(true);
      return;
    }

    const referral = result?.data?.referrals?.find(
      item => String(item.id) === String(id)
    );

    if (!referral) {
      setNotFound(true);
      return;
    }

    setData(referral);
  };

  if (notFound) {
    return (
      <>
        <Navbar />
        <h1 style={{ textAlign: "center" }}>
          Referral not found
        </h1>
      </>
    );
  }

  if (!data) {
    return <h1>Loading...</h1>;
  }

  return (
    <>
      <Navbar />

      <div
        style={{
          padding: "40px",
        }}
      >
        <Link to="/">
          ← Back to dashboard
        </Link>

        <h1>Referral Details</h1>

        <p>
          Full information for this referral partner.
        </p>

        <div
          style={{
            background: "white",
            padding: "30px",
            borderRadius: "10px",
            width: "600px",
            marginTop: "20px",
          }}
        >
          <h2>{data.name}</h2>

          <hr />

          <p>
            <b>Referral ID:</b> {data.id}
          </p>

          <p>
            <b>Name:</b> {data.name}
          </p>

          <p>
            <b>Service Name:</b> {data.serviceName}
          </p>

          <p>
            <b>Date:</b>{" "}
            {data.date
              ? data.date.replaceAll("-", "/")
              : "N/A"}
          </p>

          <p>
            <b>Profit:</b>{" "}
            {data.profit
              ? new Intl.NumberFormat(
                  "en-US",
                  {
                    style: "currency",
                    currency: "USD",
                    maximumFractionDigits: 0,
                  }
                ).format(data.profit)
              : "N/A"}
          </p>
        </div>
      </div>
    </>
  );
};

export default ReferralDetails;