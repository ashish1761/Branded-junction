
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const SalesMaterialScreen = () => {
    const navigate = useNavigate();

    // ==================================================
    // PRODUCT MASTER
    // ==================================================

    //   const products = [
    //     "T-Shirts",
    //     "Shirts",
    //     "Jeans",
    //     "Formal Wear",
    //     "Shorts",
    //     "Tracksuits",
    //     "Jackets",
    //     "Shoes",
    //     "Slippers",
    //     "Custom Items",
    //   ];

    const products = [
        // A - D
        "Accessories",
        "Activewear",
        "Blazers",
        "Cargo Pants",
        "Coats",

        // E - H
        "Ethnic Wear",
        "Formal Wear",
        "Gloves",
        "Hoodies",

        // I - L
        "Innerwear",
        "Jackets",
        "Jeans",
        "Knitwear",
        "Loungewear",

        // M - P
        "Napkins",
        "Overalls",
        "Pajamas",
        "Polos",

        // Q - T
        "Shirts",
        "Shoes",
        "Shorts",
        "Slippers",
        "Socks",
        "Suits",
        "Sweaters",
        "Swimwear",
        "T-Shirts",
        "Trousers",

        // U - Z
        "Underwear",
        "Vests",
        "Winterwear",
        "Zip-ups"
    ];


    // ==================================================
    // DATE HELPERS
    // ==================================================

    const getToday = () => {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    const formatDate = (dateString) => {
        if (!dateString) return "-";

        const date = new Date(`${dateString}T00:00:00`);

        return date.toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    const getTime = () => {
        return new Date().toLocaleTimeString("en-IN", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    // ==================================================
    // FORM STATES
    // ==================================================

    const [product, setProduct] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");
    const [paymentType, setPaymentType] = useState("");
    const [saleDate, setSaleDate] = useState(getToday());

    const [error, setError] = useState("");

    // ==================================================
    // SALES DATA
    // ==================================================

    const [salesEntries, setSalesEntries] = useState(() => {
        const savedSales = localStorage.getItem(
            "brandJunctionsSales"
        );

        return savedSales
            ? JSON.parse(savedSales)
            : [];
    });

    // ==================================================
    // INWARD DATA
    // ==================================================

    const [inwardEntries] = useState(() => {
        const savedInward = localStorage.getItem(
            "brandJunctionsInward"
        );

        return savedInward
            ? JSON.parse(savedInward)
            : [];
    });

    // ==================================================
    // DATE FILTER
    // ==================================================

    const [filterFromDate, setFilterFromDate] =
        useState("");

    const [filterToDate, setFilterToDate] =
        useState(getToday());

    // ==================================================
    // SAVE SALES
    // ==================================================

    useEffect(() => {
        localStorage.setItem(
            "brandJunctionsSales",
            JSON.stringify(salesEntries)
        );
    }, [salesEntries]);

    // ==================================================
    // ANIMATIONS / RESPONSIVE CSS
    // ==================================================

    useEffect(() => {
        const style = document.createElement("style");

        style.innerHTML = `
      @keyframes salesFade {
        from {
          opacity: 0;
          transform: translateY(18px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes salesSlide {
        from {
          opacity: 0;
          transform: translateX(-18px);
        }

        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes salesGlow {
        0%, 100% {
          box-shadow: 0 0 0 rgba(255,101,0,0);
        }

        50% {
          box-shadow: 0 0 35px rgba(255,101,0,0.12);
        }
      }

      @keyframes salesShake {
        0%, 100% {
          transform: translateX(0);
        }

        25% {
          transform: translateX(-5px);
        }

        50% {
          transform: translateX(5px);
        }

        75% {
          transform: translateX(-3px);
        }
      }

      @keyframes salesPulse {
        0%, 100% {
          opacity: 1;
        }

        50% {
          opacity: 0.5;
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

      .sales-input:focus,
      .sales-select:focus {
        outline: none;
        border-color: #ff6500 !important;
        box-shadow:
          0 0 0 4px rgba(255,101,0,0.08);
        background:
          rgba(255,101,0,0.045) !important;
      }

      .sales-add:hover {
        transform: translateY(-2px);
        box-shadow:
          0 14px 30px rgba(255,101,0,0.28);
      }

      .sales-add:active {
        transform: scale(0.98);
      }

      .sales-back:hover {
        background:
          rgba(255,255,255,0.08) !important;
      }

      .sales-delete:hover {
        color: #ff7d7d !important;
        background:
          rgba(255,70,70,0.10) !important;
        border-color:
          rgba(255,70,70,0.20) !important;
      }

      .sales-export:hover {
        background:
          rgba(255,101,0,0.15) !important;
        border-color:
          rgba(255,101,0,0.25) !important;
      }

      .sales-row:hover {
        background:
          rgba(255,255,255,0.025);
      }

      @media (max-width: 1050px) {
        .sales-main {
          padding: 20px !important;
        }

        .sales-form-grid {
          grid-template-columns:
            repeat(2, 1fr) !important;
        }

        .sales-submit {
          grid-column: span 2 !important;
        }

        .sales-summary {
          grid-template-columns:
            repeat(2, 1fr) !important;
        }

        .sales-content {
          grid-template-columns: 1fr !important;
        }
      }

      @media (max-width: 600px) {
        .sales-header {
          margin: 10px !important;
          padding: 0 13px !important;
          height: 65px !important;
        }

        .sales-header-logo {
          width: 38px !important;
          height: 38px !important;
        }

        .sales-brand {
          font-size: 15px !important;
        }

        .sales-branch {
          display: none !important;
        }

        .sales-main {
          padding: 14px !important;
        }

        .sales-title {
          font-size: 25px !important;
        }

        .sales-form-grid {
          grid-template-columns: 1fr !important;
        }

        .sales-submit {
          grid-column: span 1 !important;
        }

        .sales-summary {
          grid-template-columns:
            repeat(2, 1fr) !important;
          gap: 10px !important;
        }

        .sales-stat {
          padding: 15px !important;
        }

        .sales-stat-value {
          font-size: 21px !important;
        }

        .sales-filter-grid {
          grid-template-columns: 1fr !important;
        }

        .sales-filter-button {
          width: 100% !important;
        }

        .sales-table-container {
          overflow-x: auto !important;
        }

        .sales-table {
          min-width: 820px !important;
        }

        .sales-top-product {
          min-height: auto !important;
        }
      }

      @media (max-width: 360px) {
        .sales-summary {
          grid-template-columns: 1fr !important;
        }
      }
    `;

        document.head.appendChild(style);

        return () => {
            document.head.removeChild(style);
        };
    }, []);

    // ==================================================
    // CALCULATE AVAILABLE STOCK
    // ==================================================

    const getAvailableStock = (productName) => {
        if (!productName) return 0;

        const inwardQuantity = inwardEntries
            .filter(
                (item) => item.product === productName
            )
            .reduce(
                (total, item) =>
                    total + Number(item.quantity || 0),
                0
            );

        const soldQuantity = salesEntries
            .filter(
                (item) => item.product === productName
            )
            .reduce(
                (total, item) =>
                    total + Number(item.quantity || 0),
                0
            );

        return Math.max(
            inwardQuantity - soldQuantity,
            0
        );
    };

    // ==================================================
    // PRODUCT STOCK LIST
    // ==================================================

    const stockSummary = useMemo(() => {
        return products.map((productName) => {
            const inward = inwardEntries
                .filter(
                    (item) => item.product === productName
                )
                .reduce(
                    (total, item) =>
                        total + Number(item.quantity || 0),
                    0
                );

            const sold = salesEntries
                .filter(
                    (item) => item.product === productName
                )
                .reduce(
                    (total, item) =>
                        total + Number(item.quantity || 0),
                    0
                );

            return {
                product: productName,
                inward,
                sold,
                available: Math.max(inward - sold, 0),
            };
        });
    }, [inwardEntries, salesEntries]);

    // ==================================================
    // CURRENT PRODUCT STOCK
    // ==================================================

    const selectedProductStock =
        getAvailableStock(product);

    // ==================================================
    // ADD SALES ENTRY
    // ==================================================

    const handleAddSale = (e) => {
        e.preventDefault();

        setError("");

        if (!product) {
            setError("Please select a product.");
            return;
        }

        if (!quantity) {
            setError("Please select quantity.");
            return;
        }

        if (!price || Number(price) <= 0) {
            setError(
                "Please enter a valid price."
            );
            return;
        }

        if (!paymentType) {
            setError(
                "Please select a payment type."
            );
            return;
        }

        if (!saleDate) {
            setError("Please select sale date.");
            return;
        }

        if (
            Number(quantity) >
            selectedProductStock
        ) {
            setError(
                `Only ${selectedProductStock} piece${selectedProductStock === 1
                    ? ""
                    : "s"
                } available for ${product}.`
            );

            return;
        }

        const newSale = {
            id: Date.now(),
            product,
            quantity: Number(quantity),
            price: Number(price),
            total:
                Number(quantity) * Number(price),
            paymentType,
            date: saleDate,
            time: getTime(),
            createdAt:
                new Date().toISOString(),
        };

        setSalesEntries((previous) => [
            newSale,
            ...previous,
        ]);

        // Reset form
        setProduct("");
        setQuantity("");
        setPrice("");
        setPaymentType("");
        setSaleDate(getToday());
    };

    // ==================================================
    // DELETE SALE
    // ==================================================

    const handleDeleteSale = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this sales entry?"
        );

        if (!confirmed) return;

        setSalesEntries((previous) =>
            previous.filter(
                (item) => item.id !== id
            )
        );
    };

    // ==================================================
    // TODAY'S DATA
    // ==================================================

    const today = getToday();

    const todaySales = salesEntries.filter(
        (item) => item.date === today
    );

    const todaySalesAmount =
        todaySales.reduce(
            (total, item) =>
                total + Number(item.total || 0),
            0
        );

    const todayPiecesSold =
        todaySales.reduce(
            (total, item) =>
                total + Number(item.quantity || 0),
            0
        );

    const todayPending =
        todaySales
            .filter(
                (item) =>
                    item.paymentType ===
                    "Pending"
            )
            .reduce(
                (total, item) =>
                    total + Number(item.total || 0),
                0
            );

    const todayUPI =
        todaySales
            .filter(
                (item) =>
                    item.paymentType === "UPI"
            )
            .reduce(
                (total, item) =>
                    total + Number(item.total || 0),
                0
            );

    const todayCash =
        todaySales
            .filter(
                (item) =>
                    item.paymentType === "Cash"
            )
            .reduce(
                (total, item) =>
                    total + Number(item.total || 0),
                0
            );

    // ==================================================
    // FILTERED SALES
    // ==================================================

    const filteredSales = useMemo(() => {
        return salesEntries.filter((item) => {
            const afterFrom =
                !filterFromDate ||
                item.date >= filterFromDate;

            const beforeTo =
                !filterToDate ||
                item.date <= filterToDate;

            return afterFrom && beforeTo;
        });
    }, [
        salesEntries,
        filterFromDate,
        filterToDate,
    ]);

    // ==================================================
    // FILTER TOTAL
    // ==================================================

    const filteredTotal = filteredSales.reduce(
        (total, item) =>
            total + Number(item.total || 0),
        0
    );

    const filteredPieces =
        filteredSales.reduce(
            (total, item) =>
                total + Number(item.quantity || 0),
            0
        );

    // ==================================================
    // PRODUCT SALES ANALYTICS
    // ==================================================

    const productSalesAnalytics =
        useMemo(() => {
            return products
                .map((productName) => {
                    const productSales =
                        filteredSales.filter(
                            (item) =>
                                item.product ===
                                productName
                        );

                    const quantity =
                        productSales.reduce(
                            (total, item) =>
                                total +
                                Number(
                                    item.quantity || 0
                                ),
                            0
                        );

                    const amount =
                        productSales.reduce(
                            (total, item) =>
                                total +
                                Number(item.total || 0),
                            0
                        );

                    return {
                        product: productName,
                        quantity,
                        amount,
                    };
                })
                .filter(
                    (item) => item.quantity > 0
                )
                .sort(
                    (a, b) =>
                        b.quantity - a.quantity
                );
        }, [filteredSales]);

    // ==================================================
    // BEST SELLER
    // ==================================================

    const bestSeller =
        productSalesAnalytics.length > 0
            ? productSalesAnalytics[0]
            : null;

    // ==================================================
    // TOTAL CURRENT STOCK
    // ==================================================

    const totalAvailableStock =
        stockSummary.reduce(
            (total, item) =>
                total + item.available,
            0
        );

    // ==================================================
    // FILTER TODAY
    // ==================================================

    const showToday = () => {
        setFilterFromDate(today);
        setFilterToDate(today);
    };

    // ==================================================
    // CLEAR FILTER
    // ==================================================

    const clearFilter = () => {
        setFilterFromDate("");
        setFilterToDate(today);
    };

    // ==================================================
    // EXCEL EXPORT
    //
    // Creates an Excel-compatible .xls file
    // without requiring another package.
    // ==================================================

    const exportToExcel = () => {
        if (filteredSales.length === 0) {
            alert(
                "There is no sales data to export."
            );
            return;
        }

        let tableRows = "";

        filteredSales.forEach(
            (item, index) => {
                tableRows += `
          <tr>
            <td>${index + 1}</td>
            <td>${item.date}</td>
            <td>${item.time || "-"}</td>
            <td>${item.product}</td>
            <td>${item.quantity}</td>
            <td>${item.price}</td>
            <td>${item.total}</td>
            <td>${item.paymentType}</td>
          </tr>
        `;
            }
        );

        const html = `
      <html>
        <head>
          <meta charset="UTF-8" />
        </head>

        <body>

          <h2>BRAND JUNCTIONS</h2>
          <h3>Sales Report</h3>

          <p>
            From:
            ${filterFromDate
                ? formatDate(
                    filterFromDate
                )
                : "All Dates"}
          </p>

          <p>
            To:
            ${filterToDate
                ? formatDate(
                    filterToDate
                )
                : "All Dates"}
          </p>

          <br />

          <table border="1">
            <thead>
              <tr>
                <th>No.</th>
                <th>Date</th>
                <th>Time</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price / Piece</th>
                <th>Total</th>
                <th>Payment Type</th>
              </tr>
            </thead>

            <tbody>
              ${tableRows}
            </tbody>

            <tfoot>
              <tr>
                <th colspan="4">
                  TOTAL
                </th>

                <th>
                  ${filteredPieces}
                </th>

                <th></th>

                <th>
                  ${filteredTotal}
                </th>

                <th></th>
              </tr>
            </tfoot>
          </table>

        </body>
      </html>
    `;

        const blob = new Blob(
            [html],
            {
                type: "application/vnd.ms-excel",
            }
        );

        const url =
            URL.createObjectURL(blob);

        const link =
            document.createElement("a");

        link.href = url;

        link.download =
            `Brand_Junctions_Sales_${today}.xls`;

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(url);
    };

    // ==================================================
    // LOGOUT
    // ==================================================

    const handleLogout = () => {
        localStorage.removeItem(
            "isLoggedIn"
        );

        localStorage.removeItem(
            "loginUser"
        );

        navigate("/login", {
            replace: true,
        });
    };

    // ==================================================
    // RENDER
    // ==================================================

    return (
        <div
            style={{
                minHeight: "100vh",
                background:
                    "radial-gradient(circle at 90% 0%, rgba(255,101,0,0.08), transparent 30%), #080d1d",
                color: "#ffffff",
                overflowX: "hidden",
            }}
        >

            {/* ==================================================
          HEADER
      ================================================== */}

            <header
                className="sales-header"
                style={{
                    height: "72px",
                    margin: "15px",
                    padding: "0 22px",
                    borderRadius: "20px",
                    background:
                        "rgba(16,23,47,0.90)",
                    border:
                        "1px solid rgba(255,255,255,0.08)",
                    backdropFilter: "blur(18px)",
                    WebkitBackdropFilter:
                        "blur(18px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent:
                        "space-between",
                    position: "sticky",
                    top: "15px",
                    zIndex: 50,
                    boxShadow:
                        "0 15px 40px rgba(0,0,0,0.22)",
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
                        className="sales-header-logo"
                        style={{
                            width: "44px",
                            height: "44px",
                            borderRadius: "13px",
                            background:
                                "linear-gradient(135deg,#ff6500,#e94e00)",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            fontSize: "14px",
                            fontWeight: "900",
                            boxShadow:
                                "0 8px 20px rgba(255,101,0,0.20)",
                        }}
                    >
                        BJ
                    </div>

                    <div>
                        <div
                            className="sales-brand"
                            style={{
                                fontSize: "18px",
                                fontWeight: "850",
                                letterSpacing:
                                    "-0.4px",
                            }}
                        >
                            BRAND JUNCTIONS
                        </div>

                        <div
                            className="sales-branch"
                            style={{
                                fontSize: "9px",
                                color:
                                    "rgba(255,255,255,0.38)",
                                marginTop: "2px",
                                letterSpacing:
                                    "1px",
                                textTransform:
                                    "uppercase",
                            }}
                        >
                            Main Branch • Clothing Store
                        </div>
                    </div>
                </div>

                {/* ACTIONS */}

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "9px",
                    }}
                >
                    <button
                        className="sales-back"
                        onClick={() =>
                            navigate("/dashboard")
                        }
                        style={{
                            height: "39px",
                            padding: "0 14px",
                            borderRadius: "10px",
                            background:
                                "rgba(255,255,255,0.04)",
                            border:
                                "1px solid rgba(255,255,255,0.08)",
                            color:
                                "rgba(255,255,255,0.65)",
                            cursor: "pointer",
                            fontSize: "11px",
                            fontWeight: "700",
                            transition:
                                "all 0.25s ease",
                        }}
                    >
                        ← Dashboard
                    </button>

                    <button
                        onClick={handleLogout}
                        style={{
                            height: "39px",
                            padding: "0 14px",
                            borderRadius: "10px",
                            background:
                                "rgba(255,255,255,0.04)",
                            border:
                                "1px solid rgba(255,255,255,0.08)",
                            color:
                                "rgba(255,255,255,0.60)",
                            cursor: "pointer",
                            fontSize: "11px",
                            fontWeight: "700",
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
                className="sales-main"
                style={{
                    maxWidth: "1400px",
                    margin: "0 auto",
                    padding: "25px",
                }}
            >

                {/* ==================================================
            TITLE
        ================================================== */}

                <section
                    style={{
                        marginBottom: "25px",
                        animation:
                            "salesSlide 0.6s ease both",
                    }}
                >
                    <div
                        style={{
                            color: "#ff6500",
                            fontSize: "10px",
                            fontWeight: "800",
                            letterSpacing:
                                "1.7px",
                            textTransform:
                                "uppercase",
                            marginBottom: "8px",
                        }}
                    >
                        Sales Management
                    </div>

                    <h1
                        className="sales-title"
                        style={{
                            margin: 0,
                            fontSize: "31px",
                            fontWeight: "850",
                            letterSpacing:
                                "-1px",
                        }}
                    >
                        Sales Material
                    </h1>

                    <p
                        style={{
                            margin:
                                "8px 0 0",
                            color:
                                "rgba(255,255,255,0.38)",
                            fontSize: "13px",
                        }}
                    >
                        Record every sale and track
                        your Brand Junctions
                        performance.
                    </p>
                </section>

                {/* ==================================================
            TOP STATISTICS
        ================================================== */}

                <section
                    className="sales-summary"
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(4, 1fr)",
                        gap: "14px",
                        marginBottom: "22px",
                    }}
                >

                    {/* TODAY SALES */}

                    <div
                        className="sales-stat"
                        style={{
                            padding: "20px",
                            borderRadius: "18px",
                            background:
                                "linear-gradient(145deg,rgba(255,101,0,0.15),rgba(255,101,0,0.025))",
                            border:
                                "1px solid rgba(255,101,0,0.18)",
                            animation:
                                "salesFade 0.5s ease 0.1s both",
                            animationName:
                                "salesFade, salesGlow",
                            animationDuration:
                                "0.5s, 4s",
                            animationDelay:
                                "0.1s, 1s",
                            animationIterationCount:
                                "1, infinite",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "10px",
                                color:
                                    "rgba(255,255,255,0.43)",
                                fontWeight: "750",
                            }}
                        >
                            TODAY'S SALES
                        </div>

                        <div
                            className="sales-stat-value"
                            style={{
                                fontSize: "27px",
                                fontWeight: "850",
                                marginTop: "10px",
                            }}
                        >
                            ₹
                            {todaySalesAmount.toLocaleString(
                                "en-IN"
                            )}
                        </div>

                        <div
                            style={{
                                marginTop: "4px",
                                fontSize: "10px",
                                color: "#ff7d2b",
                            }}
                        >
                            Today's revenue
                        </div>
                    </div>

                    {/* PIECES */}

                    <div
                        className="sales-stat"
                        style={{
                            padding: "20px",
                            borderRadius: "18px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                            animation:
                                "salesFade 0.5s ease 0.2s both",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "10px",
                                color:
                                    "rgba(255,255,255,0.43)",
                                fontWeight: "750",
                            }}
                        >
                            PIECES SOLD
                        </div>

                        <div
                            className="sales-stat-value"
                            style={{
                                fontSize: "27px",
                                fontWeight: "850",
                                marginTop: "10px",
                            }}
                        >
                            {todayPiecesSold}
                        </div>

                        <div
                            style={{
                                marginTop: "4px",
                                fontSize: "10px",
                                color:
                                    "rgba(255,255,255,0.30)",
                            }}
                        >
                            Pieces sold today
                        </div>
                    </div>

                    {/* PENDING */}

                    <div
                        className="sales-stat"
                        style={{
                            padding: "20px",
                            borderRadius: "18px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                            animation:
                                "salesFade 0.5s ease 0.3s both",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "10px",
                                color:
                                    "rgba(255,255,255,0.43)",
                                fontWeight: "750",
                            }}
                        >
                            PENDING
                        </div>

                        <div
                            className="sales-stat-value"
                            style={{
                                fontSize: "27px",
                                fontWeight: "850",
                                marginTop: "10px",
                            }}
                        >
                            ₹
                            {todayPending.toLocaleString(
                                "en-IN"
                            )}
                        </div>

                        <div
                            style={{
                                marginTop: "4px",
                                fontSize: "10px",
                                color: "#ffb15c",
                            }}
                        >
                            To be collected
                        </div>
                    </div>

                    {/* STOCK */}

                    <div
                        className="sales-stat"
                        style={{
                            padding: "20px",
                            borderRadius: "18px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                            animation:
                                "salesFade 0.5s ease 0.4s both",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "10px",
                                color:
                                    "rgba(255,255,255,0.43)",
                                fontWeight: "750",
                            }}
                        >
                            AVAILABLE STOCK
                        </div>

                        <div
                            className="sales-stat-value"
                            style={{
                                fontSize: "27px",
                                fontWeight: "850",
                                marginTop: "10px",
                            }}
                        >
                            {totalAvailableStock}
                        </div>

                        <div
                            style={{
                                marginTop: "4px",
                                fontSize: "10px",
                                color:
                                    "rgba(255,255,255,0.30)",
                            }}
                        >
                            Pieces available
                        </div>
                    </div>
                </section>

                {/* ==================================================
            ADD SALES
        ================================================== */}

                <section
                    style={{
                        padding: "23px",
                        borderRadius: "21px",
                        background:
                            "rgba(255,255,255,0.035)",
                        border:
                            "1px solid rgba(255,255,255,0.07)",
                        marginBottom: "22px",
                        animation:
                            "salesFade 0.6s ease 0.45s both",
                    }}
                >

                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent:
                                "space-between",
                            gap: "15px",
                            marginBottom: "19px",
                            flexWrap: "wrap",
                        }}
                    >
                        <div>
                            <div
                                style={{
                                    fontSize: "15px",
                                    fontWeight: "800",
                                }}
                            >
                                Add Sales Entry
                            </div>

                            <div
                                style={{
                                    fontSize: "10px",
                                    color:
                                        "rgba(255,255,255,0.32)",
                                    marginTop: "4px",
                                }}
                            >
                                Record a new customer
                                purchase.
                            </div>
                        </div>

                        {/* STOCK INDICATOR */}

                        {product && (
                            <div
                                style={{
                                    padding:
                                        "7px 11px",
                                    borderRadius: "9px",
                                    background:
                                        selectedProductStock >
                                            0
                                            ? "rgba(85,220,140,0.08)"
                                            : "rgba(255,70,70,0.08)",
                                    border:
                                        selectedProductStock >
                                            0
                                            ? "1px solid rgba(85,220,140,0.15)"
                                            : "1px solid rgba(255,70,70,0.15)",
                                    color:
                                        selectedProductStock >
                                            0
                                            ? "#72dfa0"
                                            : "#ff8585",
                                    fontSize: "10px",
                                    fontWeight: "750",
                                }}
                            >
                                {selectedProductStock > 0
                                    ? `${selectedProductStock} pieces available`
                                    : "Out of stock"}
                            </div>
                        )}
                    </div>

                    {/* ERROR */}

                    {error && (
                        <div
                            style={{
                                padding:
                                    "11px 13px",
                                marginBottom: "17px",
                                borderRadius: "11px",
                                background:
                                    "rgba(255,70,70,0.08)",
                                border:
                                    "1px solid rgba(255,70,70,0.18)",
                                color: "#ff8b8b",
                                fontSize: "11px",
                                fontWeight: "650",
                                animation:
                                    "salesShake 0.35s ease",
                            }}
                        >
                            ⚠ {error}
                        </div>
                    )}

                    <form
                        onSubmit={handleAddSale}
                        className="sales-form-grid"
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "1.3fr 0.75fr 1fr 1fr 1fr auto",
                            gap: "12px",
                            alignItems: "end",
                        }}
                    >

                        {/* PRODUCT */}

                        <div>
                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "8px",
                                    fontSize: "10px",
                                    color:
                                        "rgba(255,255,255,0.50)",
                                    fontWeight: "750",
                                }}
                            >
                                PRODUCT
                            </label>

                            <select
                                className="sales-select"
                                value={product}
                                onChange={(e) => {
                                    setProduct(
                                        e.target.value
                                    );
                                    setQuantity("");
                                    setError("");
                                }}
                                style={{
                                    width: "100%",
                                    height: "50px",
                                    borderRadius: "12px",
                                    padding:
                                        "0 13px",
                                    color: product
                                        ? "#ffffff"
                                        : "rgba(255,255,255,0.35)",
                                    background:
                                        "rgba(255,255,255,0.045)",
                                    border:
                                        "1px solid rgba(255,255,255,0.09)",
                                    fontSize: "12px",
                                    fontWeight: "600",
                                    cursor: "pointer",
                                }}
                            >
                                <option
                                    value=""
                                    style={{
                                        background:
                                            "#11182f",
                                    }}
                                >
                                    Select Product
                                </option>

                                {products.map(
                                    (productName) => {
                                        const stock =
                                            getAvailableStock(
                                                productName
                                            );

                                        return (
                                            <option
                                                key={
                                                    productName
                                                }
                                                value={
                                                    productName
                                                }
                                                disabled={
                                                    stock === 0
                                                }
                                                style={{
                                                    background:
                                                        "#11182f",
                                                    color:
                                                        "#ffffff",
                                                }}
                                            >
                                                {productName}
                                                {" "}
                                                {stock === 0
                                                    ? "(Out of Stock)"
                                                    : `(${stock})`}
                                            </option>
                                        );
                                    }
                                )}
                            </select>
                        </div>

                        {/* QUANTITY */}

                        <div>
                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "8px",
                                    fontSize: "10px",
                                    color:
                                        "rgba(255,255,255,0.50)",
                                    fontWeight: "750",
                                }}
                            >
                                QUANTITY
                            </label>

                            <select
                                className="sales-select"
                                value={quantity}
                                onChange={(e) => {
                                    setQuantity(
                                        e.target.value
                                    );
                                    setError("");
                                }}
                                disabled={
                                    !product ||
                                    selectedProductStock ===
                                    0
                                }
                                style={{
                                    width: "100%",
                                    height: "50px",
                                    borderRadius: "12px",
                                    padding:
                                        "0 13px",
                                    color:
                                        quantity
                                            ? "#ffffff"
                                            : "rgba(255,255,255,0.35)",
                                    background:
                                        "rgba(255,255,255,0.045)",
                                    border:
                                        "1px solid rgba(255,255,255,0.09)",
                                    fontSize: "12px",
                                    fontWeight: "600",
                                    cursor:
                                        product
                                            ? "pointer"
                                            : "not-allowed",
                                }}
                            >
                                <option
                                    value=""
                                    style={{
                                        background:
                                            "#11182f",
                                    }}
                                >
                                    Qty
                                </option>

                                {Array.from(
                                    {
                                        length:
                                            Math.min(
                                                selectedProductStock,
                                                100
                                            ),
                                    },
                                    (_, index) =>
                                        index + 1
                                ).map(
                                    (number) => (
                                        <option
                                            key={number}
                                            value={number}
                                            style={{
                                                background:
                                                    "#11182f",
                                                color:
                                                    "#ffffff",
                                            }}
                                        >
                                            {number}
                                        </option>
                                    )
                                )}
                            </select>
                        </div>

                        {/* PRICE */}

                        <div>
                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "8px",
                                    fontSize: "10px",
                                    color:
                                        "rgba(255,255,255,0.50)",
                                    fontWeight: "750",
                                }}
                            >
                                PRICE / PIECE
                            </label>

                            <div
                                style={{
                                    position:
                                        "relative",
                                }}
                            >
                                <span
                                    style={{
                                        position:
                                            "absolute",
                                        left: "14px",
                                        top: "50%",
                                        transform:
                                            "translateY(-50%)",
                                        color:
                                            "rgba(255,255,255,0.35)",
                                        fontSize:
                                            "13px",
                                        fontWeight:
                                            "700",
                                    }}
                                >
                                    ₹
                                </span>

                                <input
                                    className="sales-input"
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    value={price}
                                    onChange={(e) => {
                                        setPrice(
                                            e.target.value
                                        );
                                        setError("");
                                    }}
                                    placeholder="0.00"
                                    style={{
                                        width: "100%",
                                        height: "50px",
                                        borderRadius:
                                            "12px",
                                        padding:
                                            "0 12px 0 30px",
                                        color: "#ffffff",
                                        background:
                                            "rgba(255,255,255,0.045)",
                                        border:
                                            "1px solid rgba(255,255,255,0.09)",
                                        fontSize:
                                            "12px",
                                        fontWeight:
                                            "600",
                                    }}
                                />
                            </div>
                        </div>

                        {/* PAYMENT */}

                        <div>
                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "8px",
                                    fontSize: "10px",
                                    color:
                                        "rgba(255,255,255,0.50)",
                                    fontWeight: "750",
                                }}
                            >
                                PAYMENT
                            </label>

                            <select
                                className="sales-select"
                                value={paymentType}
                                onChange={(e) => {
                                    setPaymentType(
                                        e.target.value
                                    );
                                    setError("");
                                }}
                                style={{
                                    width: "100%",
                                    height: "50px",
                                    borderRadius: "12px",
                                    padding:
                                        "0 13px",
                                    color:
                                        paymentType
                                            ? "#ffffff"
                                            : "rgba(255,255,255,0.35)",
                                    background:
                                        "rgba(255,255,255,0.045)",
                                    border:
                                        "1px solid rgba(255,255,255,0.09)",
                                    fontSize: "12px",
                                    fontWeight: "600",
                                    cursor: "pointer",
                                }}
                            >
                                <option
                                    value=""
                                    style={{
                                        background:
                                            "#11182f",
                                    }}
                                >
                                    Payment Type
                                </option>

                                <option
                                    value="UPI"
                                    style={{
                                        background:
                                            "#11182f",
                                    }}
                                >
                                    UPI
                                </option>

                                <option
                                    value="Cash"
                                    style={{
                                        background:
                                            "#11182f",
                                    }}
                                >
                                    Cash
                                </option>

                                <option
                                    value="Pending"
                                    style={{
                                        background:
                                            "#11182f",
                                    }}
                                >
                                    Pending
                                </option>
                            </select>
                        </div>

                        {/* DATE */}

                        <div>
                            <label
                                style={{
                                    display: "block",
                                    marginBottom: "8px",
                                    fontSize: "10px",
                                    color:
                                        "rgba(255,255,255,0.50)",
                                    fontWeight: "750",
                                }}
                            >
                                SALE DATE
                            </label>

                            <input
                                className="sales-input"
                                type="date"
                                value={saleDate}
                                onChange={(e) =>
                                    setSaleDate(
                                        e.target.value
                                    )
                                }
                                style={{
                                    width: "100%",
                                    height: "50px",
                                    borderRadius: "12px",
                                    padding:
                                        "0 11px",
                                    color: "#ffffff",
                                    background:
                                        "rgba(255,255,255,0.045)",
                                    border:
                                        "1px solid rgba(255,255,255,0.09)",
                                    fontSize: "11px",
                                    fontWeight: "600",
                                    colorScheme:
                                        "dark",
                                }}
                            />
                        </div>

                        {/* ADD */}

                        <button
                            className="sales-add sales-submit"
                            type="submit"
                            style={{
                                height: "50px",
                                padding:
                                    "0 20px",
                                border: "none",
                                borderRadius:
                                    "12px",
                                background:
                                    "linear-gradient(135deg,#ff6500,#e94e00)",
                                color: "#ffffff",
                                fontSize: "11px",
                                fontWeight: "800",
                                letterSpacing:
                                    "0.5px",
                                cursor: "pointer",
                                transition:
                                    "all 0.25s ease",
                                whiteSpace:
                                    "nowrap",
                            }}
                        >
                            + ADD SALE
                        </button>
                    </form>

                    {/* LIVE TOTAL */}

                    {quantity && price && (
                        <div
                            style={{
                                marginTop:
                                    "17px",
                                display: "flex",
                                alignItems:
                                    "center",
                                justifyContent:
                                    "flex-end",
                                gap: "8px",
                                color:
                                    "rgba(255,255,255,0.40)",
                                fontSize: "11px",
                            }}
                        >
                            Entry Total:

                            <strong
                                style={{
                                    color:
                                        "#ff7d2b",
                                    fontSize:
                                        "17px",
                                }}
                            >
                                ₹
                                {(
                                    Number(quantity) *
                                    Number(price)
                                ).toLocaleString(
                                    "en-IN"
                                )}
                            </strong>
                        </div>
                    )}
                </section>

                {/* ==================================================
            ANALYTICS ROW
        ================================================== */}

                <section
                    className="sales-content"
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "1.4fr 0.6fr",
                        gap: "17px",
                        marginBottom: "22px",
                    }}
                >

                    {/* ==================================================
              DATE FILTER + SALES HISTORY
          ================================================== */}

                    <div
                        style={{
                            borderRadius: "21px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                            overflow: "hidden",
                            animation:
                                "salesFade 0.7s ease 0.55s both",
                        }}
                    >

                        {/* FILTER HEADER */}

                        <div
                            style={{
                                padding:
                                    "20px 21px",
                                borderBottom:
                                    "1px solid rgba(255,255,255,0.06)",
                            }}
                        >
                            <div
                                style={{
                                    display:
                                        "flex",
                                    alignItems:
                                        "center",
                                    justifyContent:
                                        "space-between",
                                    gap: "15px",
                                    flexWrap:
                                        "wrap",
                                }}
                            >
                                <div>
                                    <div
                                        style={{
                                            fontSize:
                                                "15px",
                                            fontWeight:
                                                "800",
                                        }}
                                    >
                                        Sales History
                                    </div>

                                    <div
                                        style={{
                                            fontSize:
                                                "10px",
                                            color:
                                                "rgba(255,255,255,0.30)",
                                            marginTop:
                                                "4px",
                                        }}
                                    >
                                        Filter sales by date
                                        and export records.
                                    </div>
                                </div>

                                <button
                                    className="sales-export"
                                    onClick={
                                        exportToExcel
                                    }
                                    style={{
                                        height:
                                            "34px",
                                        padding:
                                            "0 12px",
                                        borderRadius:
                                            "9px",
                                        background:
                                            "rgba(255,101,0,0.08)",
                                        border:
                                            "1px solid rgba(255,101,0,0.15)",
                                        color:
                                            "#ff7d2b",
                                        cursor:
                                            "pointer",
                                        fontSize:
                                            "10px",
                                        fontWeight:
                                            "750",
                                        transition:
                                            "all 0.2s ease",
                                    }}
                                >
                                    ↓ Excel
                                </button>
                            </div>

                            {/* FILTER */}

                            <div
                                className="sales-filter-grid"
                                style={{
                                    display:
                                        "grid",
                                    gridTemplateColumns:
                                        "1fr 1fr auto auto",
                                    gap: "10px",
                                    marginTop:
                                        "18px",
                                    alignItems:
                                        "end",
                                }}
                            >

                                {/* FROM */}

                                <div>
                                    <label
                                        style={{
                                            display:
                                                "block",
                                            marginBottom:
                                                "7px",
                                            fontSize:
                                                "9px",
                                            color:
                                                "rgba(255,255,255,0.38)",
                                            fontWeight:
                                                "750",
                                        }}
                                    >
                                        FROM DATE
                                    </label>

                                    <input
                                        className="sales-input"
                                        type="date"
                                        value={
                                            filterFromDate
                                        }
                                        max={
                                            filterToDate ||
                                            today
                                        }
                                        onChange={(e) =>
                                            setFilterFromDate(
                                                e.target.value
                                            )
                                        }
                                        style={{
                                            width:
                                                "100%",
                                            height:
                                                "40px",
                                            borderRadius:
                                                "9px",
                                            padding:
                                                "0 10px",
                                            color:
                                                "#ffffff",
                                            background:
                                                "rgba(255,255,255,0.04)",
                                            border:
                                                "1px solid rgba(255,255,255,0.08)",
                                            fontSize:
                                                "10px",
                                            colorScheme:
                                                "dark",
                                        }}
                                    />
                                </div>

                                {/* TO */}

                                <div>
                                    <label
                                        style={{
                                            display:
                                                "block",
                                            marginBottom:
                                                "7px",
                                            fontSize:
                                                "9px",
                                            color:
                                                "rgba(255,255,255,0.38)",
                                            fontWeight:
                                                "750",
                                        }}
                                    >
                                        TO DATE
                                    </label>

                                    <input
                                        className="sales-input"
                                        type="date"
                                        value={
                                            filterToDate
                                        }
                                        min={
                                            filterFromDate ||
                                            undefined
                                        }
                                        max={today}
                                        onChange={(e) =>
                                            setFilterToDate(
                                                e.target.value
                                            )
                                        }
                                        style={{
                                            width:
                                                "100%",
                                            height:
                                                "40px",
                                            borderRadius:
                                                "9px",
                                            padding:
                                                "0 10px",
                                            color:
                                                "#ffffff",
                                            background:
                                                "rgba(255,255,255,0.04)",
                                            border:
                                                "1px solid rgba(255,255,255,0.08)",
                                            fontSize:
                                                "10px",
                                            colorScheme:
                                                "dark",
                                        }}
                                    />
                                </div>

                                <button
                                    className="sales-filter-button"
                                    onClick={
                                        showToday
                                    }
                                    style={{
                                        height:
                                            "40px",
                                        padding:
                                            "0 13px",
                                        borderRadius:
                                            "9px",
                                        background:
                                            "rgba(255,101,0,0.08)",
                                        border:
                                            "1px solid rgba(255,101,0,0.14)",
                                        color:
                                            "#ff7d2b",
                                        cursor:
                                            "pointer",
                                        fontSize:
                                            "10px",
                                        fontWeight:
                                            "750",
                                    }}
                                >
                                    Today
                                </button>

                                <button
                                    className="sales-filter-button"
                                    onClick={
                                        clearFilter
                                    }
                                    style={{
                                        height:
                                            "40px",
                                        padding:
                                            "0 13px",
                                        borderRadius:
                                            "9px",
                                        background:
                                            "rgba(255,255,255,0.035)",
                                        border:
                                            "1px solid rgba(255,255,255,0.08)",
                                        color:
                                            "rgba(255,255,255,0.45)",
                                        cursor:
                                            "pointer",
                                        fontSize:
                                            "10px",
                                        fontWeight:
                                            "700",
                                    }}
                                >
                                    Clear
                                </button>
                            </div>

                            {/* FILTER SUMMARY */}

                            <div
                                style={{
                                    marginTop:
                                        "15px",
                                    display:
                                        "flex",
                                    justifyContent:
                                        "space-between",
                                    alignItems:
                                        "center",
                                    gap: "10px",
                                    flexWrap:
                                        "wrap",
                                }}
                            >
                                <div
                                    style={{
                                        fontSize:
                                            "10px",
                                        color:
                                            "rgba(255,255,255,0.30)",
                                    }}
                                >
                                    {filterFromDate
                                        ? formatDate(
                                            filterFromDate
                                        )
                                        : "All dates"}{" "}
                                    →{" "}
                                    {filterToDate
                                        ? formatDate(
                                            filterToDate
                                        )
                                        : "All dates"}
                                </div>

                                <div
                                    style={{
                                        display:
                                            "flex",
                                        gap: "12px",
                                        fontSize:
                                            "10px",
                                    }}
                                >
                                    <span
                                        style={{
                                            color:
                                                "rgba(255,255,255,0.35)",
                                        }}
                                    >
                                        {filteredPieces} pieces
                                    </span>

                                    <strong
                                        style={{
                                            color:
                                                "#ff7d2b",
                                        }}
                                    >
                                        ₹
                                        {filteredTotal.toLocaleString(
                                            "en-IN"
                                        )}
                                    </strong>
                                </div>
                            </div>
                        </div>

                        {/* TABLE */}

                        <div
                            className="sales-table-container"
                            style={{
                                width:
                                    "100%",
                            }}
                        >
                            {filteredSales.length ===
                                0 ? (
                                <div
                                    style={{
                                        minHeight:
                                            "230px",
                                        display:
                                            "flex",
                                        flexDirection:
                                            "column",
                                        alignItems:
                                            "center",
                                        justifyContent:
                                            "center",
                                        color:
                                            "rgba(255,255,255,0.24)",
                                    }}
                                >
                                    <div
                                        style={{
                                            fontSize:
                                                "35px",
                                            marginBottom:
                                                "10px",
                                        }}
                                    >
                                        ↑
                                    </div>

                                    <div
                                        style={{
                                            fontSize:
                                                "12px",
                                            fontWeight:
                                                "650",
                                        }}
                                    >
                                        No sales found
                                    </div>

                                    <div
                                        style={{
                                            fontSize:
                                                "10px",
                                            marginTop:
                                                "5px",
                                        }}
                                    >
                                        Sales entries will
                                        appear here.
                                    </div>
                                </div>
                            ) : (
                                <table
                                    className="sales-table"
                                    style={{
                                        width:
                                            "100%",
                                        borderCollapse:
                                            "collapse",
                                    }}
                                >
                                    <thead>
                                        <tr>
                                            <th
                                                style={{
                                                    padding:
                                                        "13px 18px",
                                                    textAlign:
                                                        "left",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize:
                                                        "9px",
                                                    fontWeight:
                                                        "750",
                                                }}
                                            >
                                                DATE
                                            </th>

                                            <th
                                                style={{
                                                    padding:
                                                        "13px 10px",
                                                    textAlign:
                                                        "left",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize:
                                                        "9px",
                                                    fontWeight:
                                                        "750",
                                                }}
                                            >
                                                PRODUCT
                                            </th>

                                            <th
                                                style={{
                                                    padding:
                                                        "13px 10px",
                                                    textAlign:
                                                        "center",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize:
                                                        "9px",
                                                    fontWeight:
                                                        "750",
                                                }}
                                            >
                                                QTY
                                            </th>

                                            <th
                                                style={{
                                                    padding:
                                                        "13px 10px",
                                                    textAlign:
                                                        "right",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize:
                                                        "9px",
                                                    fontWeight:
                                                        "750",
                                                }}
                                            >
                                                PRICE
                                            </th>

                                            <th
                                                style={{
                                                    padding:
                                                        "13px 10px",
                                                    textAlign:
                                                        "right",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize:
                                                        "9px",
                                                    fontWeight:
                                                        "750",
                                                }}
                                            >
                                                TOTAL
                                            </th>

                                            <th
                                                style={{
                                                    padding:
                                                        "13px 10px",
                                                    textAlign:
                                                        "center",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize:
                                                        "9px",
                                                    fontWeight:
                                                        "750",
                                                }}
                                            >
                                                PAYMENT
                                            </th>

                                            <th
                                                style={{
                                                    padding:
                                                        "13px 18px",
                                                    textAlign:
                                                        "right",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize:
                                                        "9px",
                                                    fontWeight:
                                                        "750",
                                                }}
                                            >
                                                ACTION
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {filteredSales.map(
                                            (item) => (
                                                <tr
                                                    className="sales-row"
                                                    key={item.id}
                                                    style={{
                                                        borderTop:
                                                            "1px solid rgba(255,255,255,0.045)",
                                                        transition:
                                                            "background 0.2s ease",
                                                    }}
                                                >
                                                    <td
                                                        style={{
                                                            padding:
                                                                "13px 18px",
                                                            color:
                                                                "rgba(255,255,255,0.48)",
                                                            fontSize:
                                                                "10px",
                                                            whiteSpace:
                                                                "nowrap",
                                                        }}
                                                    >
                                                        <div>
                                                            {formatDate(
                                                                item.date
                                                            )}
                                                        </div>

                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "9px",
                                                                color:
                                                                    "rgba(255,255,255,0.25)",
                                                                marginTop:
                                                                    "3px",
                                                            }}
                                                        >
                                                            {item.time ||
                                                                "-"}
                                                        </div>
                                                    </td>

                                                    <td
                                                        style={{
                                                            padding:
                                                                "13px 10px",
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "11px",
                                                                fontWeight:
                                                                    "700",
                                                                whiteSpace:
                                                                    "nowrap",
                                                            }}
                                                        >
                                                            {item.product}
                                                        </div>
                                                    </td>

                                                    <td
                                                        style={{
                                                            padding:
                                                                "13px 10px",
                                                            textAlign:
                                                                "center",
                                                        }}
                                                    >
                                                        <span
                                                            style={{
                                                                padding:
                                                                    "5px 8px",
                                                                borderRadius:
                                                                    "7px",
                                                                background:
                                                                    "rgba(255,101,0,0.08)",
                                                                color:
                                                                    "#ff7d2b",
                                                                fontSize:
                                                                    "10px",
                                                                fontWeight:
                                                                    "800",
                                                            }}
                                                        >
                                                            {item.quantity}
                                                        </span>
                                                    </td>

                                                    <td
                                                        style={{
                                                            padding:
                                                                "13px 10px",
                                                            textAlign:
                                                                "right",
                                                            fontSize:
                                                                "10px",
                                                            color:
                                                                "rgba(255,255,255,0.50)",
                                                            whiteSpace:
                                                                "nowrap",
                                                        }}
                                                    >
                                                        ₹
                                                        {Number(
                                                            item.price
                                                        ).toLocaleString(
                                                            "en-IN"
                                                        )}
                                                    </td>

                                                    <td
                                                        style={{
                                                            padding:
                                                                "13px 10px",
                                                            textAlign:
                                                                "right",
                                                            fontSize:
                                                                "11px",
                                                            fontWeight:
                                                                "800",
                                                            whiteSpace:
                                                                "nowrap",
                                                        }}
                                                    >
                                                        ₹
                                                        {Number(
                                                            item.total
                                                        ).toLocaleString(
                                                            "en-IN"
                                                        )}
                                                    </td>

                                                    <td
                                                        style={{
                                                            padding:
                                                                "13px 10px",
                                                            textAlign:
                                                                "center",
                                                        }}
                                                    >
                                                        <span
                                                            style={{
                                                                display:
                                                                    "inline-block",
                                                                padding:
                                                                    "5px 8px",
                                                                borderRadius:
                                                                    "7px",
                                                                background:
                                                                    item.paymentType ===
                                                                        "Pending"
                                                                        ? "rgba(255,174,92,0.08)"
                                                                        : "rgba(85,220,140,0.08)",
                                                                color:
                                                                    item.paymentType ===
                                                                        "Pending"
                                                                        ? "#ffb15c"
                                                                        : "#72dfa0",
                                                                fontSize:
                                                                    "9px",
                                                                fontWeight:
                                                                    "750",
                                                            }}
                                                        >
                                                            {
                                                                item.paymentType
                                                            }
                                                        </span>
                                                    </td>

                                                    <td
                                                        style={{
                                                            padding:
                                                                "13px 18px",
                                                            textAlign:
                                                                "right",
                                                        }}
                                                    >
                                                        <button
                                                            className="sales-delete"
                                                            onClick={() =>
                                                                handleDeleteSale(
                                                                    item.id
                                                                )
                                                            }
                                                            style={{
                                                                width:
                                                                    "31px",
                                                                height:
                                                                    "31px",
                                                                borderRadius:
                                                                    "8px",
                                                                border:
                                                                    "1px solid rgba(255,255,255,0.06)",
                                                                background:
                                                                    "transparent",
                                                                color:
                                                                    "rgba(255,255,255,0.30)",
                                                                cursor:
                                                                    "pointer",
                                                                fontSize:
                                                                    "16px",
                                                                transition:
                                                                    "all 0.2s ease",
                                                            }}
                                                        >
                                                            ×
                                                        </button>
                                                    </td>
                                                </tr>
                                            )
                                        )}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>

                    {/* ==================================================
              PRODUCT ANALYTICS
          ================================================== */}

                    <div
                        className="sales-top-product"
                        style={{
                            borderRadius:
                                "21px",
                            background:
                                "linear-gradient(145deg,rgba(255,101,0,0.12),rgba(255,255,255,0.025))",
                            border:
                                "1px solid rgba(255,101,0,0.14)",
                            padding:
                                "21px",
                            minHeight:
                                "300px",
                            animation:
                                "salesFade 0.7s ease 0.65s both",
                            overflow:
                                "hidden",
                            position:
                                "relative",
                        }}
                    >

                        {/* DECORATION */}

                        <div
                            style={{
                                position:
                                    "absolute",
                                width:
                                    "190px",
                                height:
                                    "190px",
                                borderRadius:
                                    "50%",
                                background:
                                    "rgba(255,101,0,0.07)",
                                right:
                                    "-95px",
                                top:
                                    "-95px",
                            }}
                        />

                        <div
                            style={{
                                fontSize:
                                    "10px",
                                color:
                                    "#ff7d2b",
                                fontWeight:
                                    "800",
                                letterSpacing:
                                    "1.3px",
                            }}
                        >
                            BEST SELLING PRODUCT
                        </div>

                        {bestSeller ? (
                            <>
                                <div
                                    style={{
                                        marginTop:
                                            "22px",
                                        fontSize:
                                            "42px",
                                    }}
                                >
                                    👕
                                </div>

                                <div
                                    style={{
                                        marginTop:
                                            "12px",
                                        fontSize:
                                            "21px",
                                        fontWeight:
                                            "850",
                                    }}
                                >
                                    {bestSeller.product}
                                </div>

                                <div
                                    style={{
                                        marginTop:
                                            "5px",
                                        color:
                                            "rgba(255,255,255,0.38)",
                                        fontSize:
                                            "10px",
                                    }}
                                >
                                    Most sold for the
                                    selected date range
                                </div>

                                <div
                                    style={{
                                        marginTop:
                                            "22px",
                                        display:
                                            "flex",
                                        alignItems:
                                            "baseline",
                                        gap:
                                            "6px",
                                    }}
                                >
                                    <span
                                        style={{
                                            fontSize:
                                                "30px",
                                            fontWeight:
                                                "850",
                                        }}
                                    >
                                        {
                                            bestSeller.quantity
                                        }
                                    </span>

                                    <span
                                        style={{
                                            fontSize:
                                                "10px",
                                            color:
                                                "rgba(255,255,255,0.35)",
                                        }}
                                    >
                                        pieces sold
                                    </span>
                                </div>

                                <div
                                    style={{
                                        marginTop:
                                            "5px",
                                        color:
                                            "#ff7d2b",
                                        fontSize:
                                            "11px",
                                        fontWeight:
                                            "700",
                                    }}
                                >
                                    ₹
                                    {bestSeller.amount.toLocaleString(
                                        "en-IN"
                                    )}{" "}
                                    revenue
                                </div>
                            </>
                        ) : (
                            <div
                                style={{
                                    minHeight:
                                        "220px",
                                    display:
                                        "flex",
                                    flexDirection:
                                        "column",
                                    justifyContent:
                                        "center",
                                    alignItems:
                                        "center",
                                    textAlign:
                                        "center",
                                    color:
                                        "rgba(255,255,255,0.28)",
                                }}
                            >
                                <div
                                    style={{
                                        fontSize:
                                            "38px",
                                        marginBottom:
                                            "10px",
                                    }}
                                >
                                    ★
                                </div>

                                <div
                                    style={{
                                        fontSize:
                                            "11px",
                                        fontWeight:
                                            "650",
                                    }}
                                >
                                    No sales data
                                    yet
                                </div>

                                <div
                                    style={{
                                        fontSize:
                                            "9px",
                                        marginTop:
                                            "5px",
                                    }}
                                >
                                    Your best seller
                                    will appear here.
                                </div>
                            </div>
                        )}
                    </div>
                </section>

                {/* ==================================================
            PRODUCT SALES RANKING
        ================================================== */}

                <section
                    style={{
                        borderRadius:
                            "21px",
                        background:
                            "rgba(255,255,255,0.035)",
                        border:
                            "1px solid rgba(255,255,255,0.07)",
                        overflow:
                            "hidden",
                        marginBottom:
                            "22px",
                        animation:
                            "salesFade 0.7s ease 0.7s both",
                    }}
                >

                    <div
                        style={{
                            padding:
                                "20px 21px",
                            borderBottom:
                                "1px solid rgba(255,255,255,0.06)",
                            display:
                                "flex",
                            alignItems:
                                "center",
                            justifyContent:
                                "space-between",
                            gap:
                                "10px",
                        }}
                    >
                        <div>
                            <div
                                style={{
                                    fontSize:
                                        "15px",
                                    fontWeight:
                                        "800",
                                }}
                            >
                                Product Sales Ranking
                            </div>

                            <div
                                style={{
                                    fontSize:
                                        "10px",
                                    color:
                                        "rgba(255,255,255,0.30)",
                                    marginTop:
                                        "4px",
                                }}
                            >
                                Which products are
                                selling the most.
                            </div>
                        </div>

                        <div
                            style={{
                                padding:
                                    "6px 9px",
                                borderRadius:
                                    "8px",
                                background:
                                    "rgba(255,101,0,0.08)",
                                color:
                                    "#ff7d2b",
                                fontSize:
                                    "9px",
                                fontWeight:
                                    "750",
                            }}
                        >
                            {productSalesAnalytics.length} Products
                        </div>
                    </div>

                    <div
                        style={{
                            padding:
                                "8px 21px 12px",
                        }}
                    >
                        {productSalesAnalytics.length ===
                            0 ? (
                            <div
                                style={{
                                    minHeight:
                                        "130px",
                                    display:
                                        "flex",
                                    alignItems:
                                        "center",
                                    justifyContent:
                                        "center",
                                    color:
                                        "rgba(255,255,255,0.25)",
                                    fontSize:
                                        "11px",
                                }}
                            >
                                No product sales
                                available for the
                                selected date range.
                            </div>
                        ) : (
                            productSalesAnalytics
                                .slice(0, 10)
                                .map(
                                    (
                                        item,
                                        index
                                    ) => {
                                        const maxQuantity =
                                            bestSeller
                                                ? bestSeller.quantity
                                                : 1;

                                        const percentage =
                                            Math.round(
                                                (item.quantity /
                                                    maxQuantity) *
                                                100
                                            );

                                        return (
                                            <div
                                                key={
                                                    item.product
                                                }
                                                style={{
                                                    padding:
                                                        "13px 0",
                                                    borderBottom:
                                                        index ===
                                                            Math.min(
                                                                productSalesAnalytics.length,
                                                                10
                                                            ) -
                                                            1
                                                            ? "none"
                                                            : "1px solid rgba(255,255,255,0.045)",
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        display:
                                                            "flex",
                                                        alignItems:
                                                            "center",
                                                        justifyContent:
                                                            "space-between",
                                                        gap:
                                                            "15px",
                                                        marginBottom:
                                                            "8px",
                                                    }}
                                                >
                                                    <div
                                                        style={{
                                                            display:
                                                                "flex",
                                                            alignItems:
                                                                "center",
                                                            gap:
                                                                "10px",
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                width:
                                                                    "25px",
                                                                height:
                                                                    "25px",
                                                                borderRadius:
                                                                    "8px",
                                                                background:
                                                                    index ===
                                                                        0
                                                                        ? "rgba(255,101,0,0.15)"
                                                                        : "rgba(255,255,255,0.045)",
                                                                color:
                                                                    index ===
                                                                        0
                                                                        ? "#ff7d2b"
                                                                        : "rgba(255,255,255,0.45)",
                                                                display:
                                                                    "flex",
                                                                alignItems:
                                                                    "center",
                                                                justifyContent:
                                                                    "center",
                                                                fontSize:
                                                                    "9px",
                                                                fontWeight:
                                                                    "850",
                                                            }}
                                                        >
                                                            {index +
                                                                1}
                                                        </div>

                                                        <span
                                                            style={{
                                                                fontSize:
                                                                    "11px",
                                                                fontWeight:
                                                                    "700",
                                                            }}
                                                        >
                                                            {
                                                                item.product
                                                            }
                                                        </span>
                                                    </div>

                                                    <div
                                                        style={{
                                                            textAlign:
                                                                "right",
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "11px",
                                                                fontWeight:
                                                                    "800",
                                                            }}
                                                        >
                                                            {
                                                                item.quantity
                                                            }{" "}
                                                            pcs
                                                        </div>

                                                        <div
                                                            style={{
                                                                fontSize:
                                                                    "9px",
                                                                color:
                                                                    "#ff7d2b",
                                                                marginTop:
                                                                    "2px",
                                                            }}
                                                        >
                                                            ₹
                                                            {item.amount.toLocaleString(
                                                                "en-IN"
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>

                                                <div
                                                    style={{
                                                        height:
                                                            "4px",
                                                        width:
                                                            "100%",
                                                        background:
                                                            "rgba(255,255,255,0.05)",
                                                        borderRadius:
                                                            "10px",
                                                        overflow:
                                                            "hidden",
                                                    }}
                                                >
                                                    <div
                                                        style={{
                                                            width:
                                                                `${percentage}%`,
                                                            height:
                                                                "100%",
                                                            background:
                                                                index ===
                                                                    0
                                                                    ? "#ff6500"
                                                                    : "rgba(255,101,0,0.45)",
                                                            borderRadius:
                                                                "10px",
                                                            transition:
                                                                "width 0.7s ease",
                                                        }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    }
                                )
                        )}
                    </div>
                </section>

                {/* ==================================================
            PAYMENT SUMMARY
        ================================================== */}

                <section
                    style={{
                        display:
                            "grid",
                        gridTemplateColumns:
                            "repeat(3, 1fr)",
                        gap:
                            "13px",
                        marginBottom:
                            "22px",
                    }}
                >

                    {/* CASH */}

                    <div
                        style={{
                            padding:
                                "17px",
                            borderRadius:
                                "16px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                        }}
                    >
                        <div
                            style={{
                                fontSize:
                                    "9px",
                                color:
                                    "rgba(255,255,255,0.35)",
                                fontWeight:
                                    "750",
                            }}
                        >
                            TODAY CASH
                        </div>

                        <div
                            style={{
                                fontSize:
                                    "20px",
                                fontWeight:
                                    "850",
                                marginTop:
                                    "7px",
                            }}
                        >
                            ₹
                            {todayCash.toLocaleString(
                                "en-IN"
                            )}
                        </div>
                    </div>

                    {/* UPI */}

                    <div
                        style={{
                            padding:
                                "17px",
                            borderRadius:
                                "16px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                        }}
                    >
                        <div
                            style={{
                                fontSize:
                                    "9px",
                                color:
                                    "rgba(255,255,255,0.35)",
                                fontWeight:
                                    "750",
                            }}
                        >
                            TODAY UPI
                        </div>

                        <div
                            style={{
                                fontSize:
                                    "20px",
                                fontWeight:
                                    "850",
                                marginTop:
                                    "7px",
                            }}
                        >
                            ₹
                            {todayUPI.toLocaleString(
                                "en-IN"
                            )}
                        </div>
                    </div>

                    {/* PENDING */}

                    <div
                        style={{
                            padding:
                                "17px",
                            borderRadius:
                                "16px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                        }}
                    >
                        <div
                            style={{
                                fontSize:
                                    "9px",
                                color:
                                    "rgba(255,255,255,0.35)",
                                fontWeight:
                                    "750",
                            }}
                        >
                            TODAY PENDING
                        </div>

                        <div
                            style={{
                                fontSize:
                                    "20px",
                                fontWeight:
                                    "850",
                                marginTop:
                                    "7px",
                                color:
                                    "#ffb15c",
                            }}
                        >
                            ₹
                            {todayPending.toLocaleString(
                                "en-IN"
                            )}
                        </div>
                    </div>
                </section>

                {/* ==================================================
            FOOTER
        ================================================== */}

                <div
                    style={{
                        textAlign:
                            "center",
                        padding:
                            "10px 0 20px",
                        color:
                            "rgba(255,255,255,0.17)",
                        fontSize:
                            "9px",
                        letterSpacing:
                            "1px",
                    }}
                >
                    BRAND JUNCTIONS • SALES MANAGEMENT SYSTEM
                </div>

            </main>
        </div>
    );
};

export default SalesMaterialScreen;
