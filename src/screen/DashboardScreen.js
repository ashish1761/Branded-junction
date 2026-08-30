
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const DashboardScreen = () => {
  const navigate = useNavigate();

  const [currentTime, setCurrentTime] = useState(new Date());

  // --------------------------------------------------
  // DEMO DATA
  // Later this can come from API / localStorage / DB
  // --------------------------------------------------

  const [salesData] = useState([
    {
      id: 1,
      product: "T-Shirts",
      quantity: 3,
      price: 899,
      payment: "UPI",
      time: "10:42 AM",
    },
    {
      id: 2,
      product: "Jeans",
      quantity: 1,
      price: 1499,
      payment: "Cash",
      time: "11:18 AM",
    },
    {
      id: 3,
      product: "Shirts",
      quantity: 2,
      price: 1199,
      payment: "UPI",
      time: "12:35 PM",
    },
    {
      id: 4,
      product: "Shoes",
      quantity: 1,
      price: 1999,
      payment: "Pending",
      time: "01:15 PM",
    },
  ]);

  const totalSales = salesData.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalPieces = salesData.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const pendingAmount = salesData
    .filter((item) => item.payment === "Pending")
    .reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );

  // --------------------------------------------------
  // CLOCK
  // --------------------------------------------------

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // --------------------------------------------------
  // ANIMATIONS
  // --------------------------------------------------

  useEffect(() => {
    const style = document.createElement("style");

    style.innerHTML = `
      @keyframes dashboardFade {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes dashboardSlide {
        from {
          opacity: 0;
          transform: translateX(-20px);
        }
        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes floatCard {
        0%, 100% {
          transform: translateY(0);
        }

        50% {
          transform: translateY(-4px);
        }
      }

      @keyframes orangeGlow {
        0%, 100% {
          box-shadow: 0 0 0 rgba(255,101,0,0);
        }

        50% {
          box-shadow: 0 0 35px rgba(255,101,0,0.10);
        }
      }

      @keyframes pulseDot {
        0%, 100% {
          opacity: 1;
          transform: scale(1);
        }

        50% {
          opacity: 0.5;
          transform: scale(0.8);
        }
      }

      @keyframes shine {
        0% {
          transform: translateX(-120%);
        }

        100% {
          transform: translateX(120%);
        }
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        font-family:
          Inter,
          -apple-system,
          BlinkMacSystemFont,
          "Segoe UI",
          sans-serif;
        background: #080d1d;
      }

      .dashboard-scroll::-webkit-scrollbar {
        width: 6px;
      }

      .dashboard-scroll::-webkit-scrollbar-track {
        background: transparent;
      }

      .dashboard-scroll::-webkit-scrollbar-thumb {
        background: rgba(255,255,255,0.10);
        border-radius: 20px;
      }

      .dashboard-nav:hover {
        background: rgba(255,255,255,0.08) !important;
        transform: translateY(-2px);
      }

      .dashboard-action:hover {
        transform: translateY(-5px) !important;
        border-color: rgba(255,101,0,0.35) !important;
        box-shadow: 0 18px 45px rgba(0,0,0,0.25) !important;
      }

      .dashboard-action:hover .action-arrow {
        transform: translateX(5px);
      }

      .logout-button:hover {
        background: rgba(255,70,70,0.12) !important;
        border-color: rgba(255,70,70,0.25) !important;
        color: #ff8b8b !important;
      }

      @media (max-width: 850px) {
        .dashboard-main {
          padding: 20px !important;
        }

        .dashboard-header {
          padding: 15px 18px !important;
        }

        .header-branch {
          display: none !important;
        }

        .stats-grid {
          grid-template-columns: repeat(2, 1fr) !important;
        }

        .action-grid {
          grid-template-columns: 1fr !important;
        }

        .content-grid {
          grid-template-columns: 1fr !important;
        }
      }

      @media (max-width: 500px) {
        .dashboard-main {
          padding: 14px !important;
        }

        .dashboard-header {
          border-radius: 18px !important;
        }

        .brand-name {
          font-size: 17px !important;
        }

        .stats-grid {
          grid-template-columns: 1fr 1fr !important;
          gap: 10px !important;
        }

        .stat-card {
          padding: 16px !important;
        }

        .stat-value {
          font-size: 21px !important;
        }

        .welcome-title {
          font-size: 24px !important;
        }

        .date-display {
          display: none !important;
        }
      }

      @media (max-width: 350px) {
        .stats-grid {
          grid-template-columns: 1fr !important;
        }
      }
    `;

    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // --------------------------------------------------
  // LOGOUT
  // --------------------------------------------------

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("loginUser");

    navigate("/login", {
      replace: true,
    });
  };

  // --------------------------------------------------
  // DATE
  // --------------------------------------------------

  const formattedDate = currentTime.toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );

  const formattedTime = currentTime.toLocaleTimeString(
    "en-IN",
    {
      hour: "2-digit",
      minute: "2-digit",
    }
  );

  // --------------------------------------------------
  // COMPONENT
  // --------------------------------------------------

  return (
    <div
      className="dashboard-scroll"
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at 10% 0%, rgba(255,101,0,0.08), transparent 28%), #080d1d",
        color: "#ffffff",
        overflowX: "hidden",
      }}
    >
      {/* ==================================================
          HEADER
      ================================================== */}

      <header
        className="dashboard-header"
        style={{
          height: "78px",
          margin: "15px",
          padding: "0 25px",
          borderRadius: "22px",
          background:
            "rgba(16,23,47,0.88)",
          border:
            "1px solid rgba(255,255,255,0.08)",
          backdropFilter: "blur(18px)",
          WebkitBackdropFilter: "blur(18px)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: "15px",
          zIndex: 20,
          boxShadow:
            "0 15px 45px rgba(0,0,0,0.20)",
        }}
      >
        {/* BRAND */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <div
            style={{
              width: "45px",
              height: "45px",
              borderRadius: "13px",
              background:
                "linear-gradient(135deg,#ff6500,#e94e00)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow:
                "0 8px 20px rgba(255,101,0,0.20)",
              fontWeight: "900",
              fontSize: "15px",
            }}
          >
            BJ
          </div>

          <div>
            <div
              className="brand-name"
              style={{
                fontSize: "19px",
                fontWeight: "850",
                letterSpacing: "-0.4px",
              }}
            >
              BRAND JUNCTIONS
            </div>

            <div
              className="header-branch"
              style={{
                fontSize: "10px",
                color: "rgba(255,255,255,0.40)",
                marginTop: "2px",
                letterSpacing: "1px",
                textTransform: "uppercase",
              }}
            >
              Main Branch • Clothing Store
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
          }}
        >
          <div
            className="date-display"
            style={{
              textAlign: "right",
            }}
          >
            <div
              style={{
                fontSize: "11px",
                color: "rgba(255,255,255,0.40)",
              }}
            >
              {formattedDate}
            </div>

            <div
              style={{
                fontSize: "13px",
                fontWeight: "700",
                marginTop: "3px",
              }}
            >
              {formattedTime}
            </div>
          </div>

          <button
            className="logout-button"
            onClick={handleLogout}
            style={{
              height: "40px",
              padding: "0 15px",
              borderRadius: "11px",
              border:
                "1px solid rgba(255,255,255,0.08)",
              background:
                "rgba(255,255,255,0.04)",
              color: "rgba(255,255,255,0.65)",
              cursor: "pointer",
              fontSize: "11px",
              fontWeight: "750",
              transition: "all 0.25s ease",
            }}
          >
            ⇥ Logout
          </button>
        </div>
      </header>

      {/* ==================================================
          MAIN
      ================================================== */}

      <main
        className="dashboard-main"
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          padding: "25px",
        }}
      >
        {/* ==================================================
            WELCOME
        ================================================== */}

        <section
          style={{
            marginBottom: "28px",
            animation:
              "dashboardSlide 0.6s ease forwards",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "9px",
            }}
          >
            <span
              style={{
                width: "7px",
                height: "7px",
                borderRadius: "50%",
                background: "#ff6500",
                animation:
                  "pulseDot 2s infinite",
              }}
            />

            <span
              style={{
                color: "#ff7d2b",
                fontSize: "11px",
                fontWeight: "800",
                letterSpacing: "1.5px",
                textTransform: "uppercase",
              }}
            >
              Store Overview
            </span>
          </div>

          <h1
            className="welcome-title"
            style={{
              margin: 0,
              fontSize: "31px",
              fontWeight: "850",
              letterSpacing: "-1px",
            }}
          >
            Good morning,{" "}
            <span
              style={{
                color: "#ff6500",
              }}
            >
              Brand Junctions
            </span>
          </h1>

          <p
            style={{
              margin: "8px 0 0",
              color: "rgba(255,255,255,0.40)",
              fontSize: "13px",
            }}
          >
            Here's what's happening in your store today.
          </p>
        </section>

        {/* ==================================================
            STAT CARDS
        ================================================== */}

        <section
          className="stats-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(4, 1fr)",
            gap: "15px",
            marginBottom: "28px",
          }}
        >
          {/* SALES */}

          <div
            className="stat-card"
            style={{
              padding: "21px",
              borderRadius: "19px",
              background:
                "linear-gradient(145deg,rgba(255,101,0,0.15),rgba(255,101,0,0.035))",
              border:
                "1px solid rgba(255,101,0,0.18)",
              animation:
                "dashboardFade 0.5s ease 0.1s both",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.45)",
                  fontWeight: "700",
                }}
              >
                TODAY'S SALES
              </span>

              <span style={{ fontSize: "19px" }}>
                ₹
              </span>
            </div>

            <div
              className="stat-value"
              style={{
                fontSize: "27px",
                fontWeight: "850",
                marginTop: "12px",
              }}
            >
              ₹{totalSales.toLocaleString("en-IN")}
            </div>

            <div
              style={{
                fontSize: "10px",
                color: "#ff7d2b",
                marginTop: "5px",
              }}
            >
              ↑ Today's revenue
            </div>
          </div>

          {/* PIECES */}

          <div
            className="stat-card"
            style={{
              padding: "21px",
              borderRadius: "19px",
              background:
                "rgba(255,255,255,0.035)",
              border:
                "1px solid rgba(255,255,255,0.07)",
              animation:
                "dashboardFade 0.5s ease 0.2s both",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.45)",
                  fontWeight: "700",
                }}
              >
                PIECES SOLD
              </span>

              <span style={{ fontSize: "17px" }}>
                ◈
              </span>
            </div>

            <div
              className="stat-value"
              style={{
                fontSize: "27px",
                fontWeight: "850",
                marginTop: "12px",
              }}
            >
              {totalPieces}
            </div>

            <div
              style={{
                fontSize: "10px",
                color: "rgba(255,255,255,0.35)",
                marginTop: "5px",
              }}
            >
              Products sold today
            </div>
          </div>

          {/* PENDING */}

          <div
            className="stat-card"
            style={{
              padding: "21px",
              borderRadius: "19px",
              background:
                "rgba(255,255,255,0.035)",
              border:
                "1px solid rgba(255,255,255,0.07)",
              animation:
                "dashboardFade 0.5s ease 0.3s both",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.45)",
                  fontWeight: "700",
                }}
              >
                PENDING
              </span>

              <span style={{ fontSize: "17px" }}>
                ◌
              </span>
            </div>

            <div
              className="stat-value"
              style={{
                fontSize: "27px",
                fontWeight: "850",
                marginTop: "12px",
              }}
            >
              ₹{pendingAmount.toLocaleString("en-IN")}
            </div>

            <div
              style={{
                fontSize: "10px",
                color: "#ffb15c",
                marginTop: "5px",
              }}
            >
              Payment to collect
            </div>
          </div>

          {/* STOCK */}

          <div
            className="stat-card"
            style={{
              padding: "21px",
              borderRadius: "19px",
              background:
                "rgba(255,255,255,0.035)",
              border:
                "1px solid rgba(255,255,255,0.07)",
              animation:
                "dashboardFade 0.5s ease 0.4s both",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontSize: "11px",
                  color: "rgba(255,255,255,0.45)",
                  fontWeight: "700",
                }}
              >
                TOTAL STOCK
              </span>

              <span style={{ fontSize: "17px" }}>
                ▦
              </span>
            </div>

            <div
              className="stat-value"
              style={{
                fontSize: "27px",
                fontWeight: "850",
                marginTop: "12px",
              }}
            >
              248
            </div>

            <div
              style={{
                fontSize: "10px",
                color: "rgba(255,255,255,0.35)",
                marginTop: "5px",
              }}
            >
              Available pieces
            </div>
          </div>
        </section>

        {/* ==================================================
            MAIN ACTIONS
        ================================================== */}

        <section
          className="action-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "1fr 1fr",
            gap: "17px",
            marginBottom: "28px",
          }}
        >
          {/* INWARD */}

          <button
            className="dashboard-action"
            onClick={() => navigate("/inward")}
            style={{
              position: "relative",
              overflow: "hidden",
              textAlign: "left",
              padding: "25px",
              minHeight: "170px",
              borderRadius: "22px",
              background:
                "linear-gradient(145deg,#141d3c,#10172f)",
              border:
                "1px solid rgba(255,255,255,0.08)",
              color: "#ffffff",
              cursor: "pointer",
              transition: "all 0.3s ease",
              animation:
                "dashboardFade 0.6s ease 0.5s both",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "180px",
                height: "180px",
                borderRadius: "50%",
                background:
                  "rgba(255,101,0,0.08)",
                right: "-70px",
                top: "-70px",
              }}
            />

            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "16px",
                background:
                  "rgba(255,101,0,0.13)",
                border:
                  "1px solid rgba(255,101,0,0.18)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                marginBottom: "19px",
              }}
            >
              ↓
            </div>

            <div
              style={{
                fontSize: "20px",
                fontWeight: "800",
              }}
            >
              Inward Material
            </div>

            <div
              style={{
                fontSize: "12px",
                color: "rgba(255,255,255,0.40)",
                marginTop: "7px",
              }}
            >
              Add new stock and update inventory.
            </div>

            <div
              className="action-arrow"
              style={{
                position: "absolute",
                right: "24px",
                bottom: "23px",
                fontSize: "21px",
                color: "#ff6500",
                transition: "0.25s ease",
              }}
            >
              →
            </div>
          </button>

          {/* SALES */}

          <button
            className="dashboard-action"
            onClick={() => navigate("/sales")}
            style={{
              position: "relative",
              overflow: "hidden",
              textAlign: "left",
              padding: "25px",
              minHeight: "170px",
              borderRadius: "22px",
              background:
                "linear-gradient(145deg,#141d3c,#10172f)",
              border:
                "1px solid rgba(255,255,255,0.08)",
              color: "#ffffff",
              cursor: "pointer",
              transition: "all 0.3s ease",
              animation:
                "dashboardFade 0.6s ease 0.6s both",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "180px",
                height: "180px",
                borderRadius: "50%",
                background:
                  "rgba(65,115,255,0.07)",
                right: "-70px",
                top: "-70px",
              }}
            />

            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "16px",
                background:
                  "rgba(65,115,255,0.10)",
                border:
                  "1px solid rgba(65,115,255,0.16)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "24px",
                marginBottom: "19px",
              }}
            >
              ↑
            </div>

            <div
              style={{
                fontSize: "20px",
                fontWeight: "800",
              }}
            >
              Sales Material
            </div>

            <div
              style={{
                fontSize: "12px",
                color: "rgba(255,255,255,0.40)",
                marginTop: "7px",
              }}
            >
              Record sales and track payments.
            </div>

            <div
              className="action-arrow"
              style={{
                position: "absolute",
                right: "24px",
                bottom: "23px",
                fontSize: "21px",
                color: "#6c9cff",
                transition: "0.25s ease",
              }}
            >
              →
            </div>
          </button>
        </section>

        {/* ==================================================
            LOWER CONTENT
        ================================================== */}

        <section
          className="content-grid"
          style={{
            display: "grid",
            gridTemplateColumns:
              "1.3fr 0.7fr",
            gap: "17px",
          }}
        >
          {/* RECENT SALES */}

          <div
            style={{
              borderRadius: "21px",
              background:
                "rgba(255,255,255,0.035)",
              border:
                "1px solid rgba(255,255,255,0.07)",
              overflow: "hidden",
              animation:
                "dashboardFade 0.7s ease 0.7s both",
            }}
          >
            <div
              style={{
                padding: "20px 21px",
                borderBottom:
                  "1px solid rgba(255,255,255,0.06)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: "15px",
                    fontWeight: "800",
                  }}
                >
                  Recent Sales
                </div>

                <div
                  style={{
                    fontSize: "10px",
                    color:
                      "rgba(255,255,255,0.35)",
                    marginTop: "4px",
                  }}
                >
                  Latest transactions
                </div>
              </div>

              <button
                onClick={() => navigate("/sales")}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#ff6500",
                  cursor: "pointer",
                  fontSize: "11px",
                  fontWeight: "700",
                }}
              >
                View All →
              </button>
            </div>

            {/* SALES LIST */}

            <div
              style={{
                padding: "5px 21px",
              }}
            >
              {salesData.map((item) => (
                <div
                  key={item.id}
                  style={{
                    minHeight: "67px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderBottom:
                      "1px solid rgba(255,255,255,0.045)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <div
                      style={{
                        width: "37px",
                        height: "37px",
                        borderRadius: "11px",
                        background:
                          "rgba(255,101,0,0.08)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: "14px",
                      }}
                    >
                      ◇
                    </div>

                    <div>
                      <div
                        style={{
                          fontSize: "12px",
                          fontWeight: "750",
                        }}
                      >
                        {item.product}
                      </div>

                      <div
                        style={{
                          fontSize: "10px",
                          color:
                            "rgba(255,255,255,0.30)",
                          marginTop: "3px",
                        }}
                      >
                        {item.quantity} piece
                        {item.quantity > 1
                          ? "s"
                          : ""}{" "}
                        • {item.time}
                      </div>
                    </div>
                  </div>

                  <div
                    style={{
                      textAlign: "right",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "12px",
                        fontWeight: "800",
                      }}
                    >
                      ₹
                      {(
                        item.price *
                        item.quantity
                      ).toLocaleString("en-IN")}
                    </div>

                    <div
                      style={{
                        fontSize: "9px",
                        marginTop: "3px",
                        color:
                          item.payment ===
                          "Pending"
                            ? "#ffad5c"
                            : "#68d99b",
                      }}
                    >
                      {item.payment}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* BEST SELLER */}

          <div
            style={{
              borderRadius: "21px",
              padding: "22px",
              background:
                "linear-gradient(145deg,rgba(255,101,0,0.12),rgba(255,255,255,0.025))",
              border:
                "1px solid rgba(255,101,0,0.14)",
              animation:
                "dashboardFade 0.7s ease 0.8s both",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                width: "170px",
                height: "170px",
                borderRadius: "50%",
                background:
                  "rgba(255,101,0,0.07)",
                right: "-80px",
                top: "-80px",
              }}
            />

            <div
              style={{
                fontSize: "11px",
                color: "#ff7d2b",
                fontWeight: "800",
                letterSpacing: "1.2px",
              }}
            >
              TODAY'S TOP SELLER
            </div>

            <div
              style={{
                marginTop: "25px",
                fontSize: "48px",
              }}
            >
              👕
            </div>

            <div
              style={{
                fontSize: "23px",
                fontWeight: "850",
                marginTop: "15px",
              }}
            >
              T-Shirts
            </div>

            <div
              style={{
                fontSize: "12px",
                color:
                  "rgba(255,255,255,0.40)",
                marginTop: "5px",
              }}
            >
              Your best-selling product today
            </div>

            <div
              style={{
                marginTop: "25px",
                display: "flex",
                alignItems: "baseline",
                gap: "6px",
              }}
            >
              <span
                style={{
                  fontSize: "31px",
                  fontWeight: "850",
                }}
              >
                3
              </span>

              <span
                style={{
                  fontSize: "11px",
                  color:
                    "rgba(255,255,255,0.40)",
                }}
              >
                pieces sold
              </span>
            </div>

            <button
              onClick={() => navigate("/sales")}
              style={{
                marginTop: "20px",
                width: "100%",
                height: "42px",
                borderRadius: "11px",
                border:
                  "1px solid rgba(255,101,0,0.20)",
                background:
                  "rgba(255,101,0,0.08)",
                color: "#ff7d2b",
                cursor: "pointer",
                fontSize: "11px",
                fontWeight: "750",
              }}
            >
              View Sales Analytics →
            </button>
          </div>
        </section>

        {/* FOOTER */}

        <div
          style={{
            textAlign: "center",
            marginTop: "30px",
            paddingBottom: "10px",
            color:
              "rgba(255,255,255,0.18)",
            fontSize: "9px",
            letterSpacing: "1px",
          }}
        >
          BRAND JUNCTIONS • CLOTHING MANAGEMENT SYSTEM
        </div>
      </main>
    </div>
  );
};

export default DashboardScreen;

