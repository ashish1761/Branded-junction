
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const InwardMaterialScreen = () => {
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
    // DATE
    // ==================================================

    const getToday = () => {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    };

    // ==================================================
    // STATES
    // ==================================================

    const [product, setProduct] = useState("");
    const [quantity, setQuantity] = useState("");
    const [date, setDate] = useState(getToday());

    const [inwardEntries, setInwardEntries] = useState(() => {
        const savedEntries = localStorage.getItem(
            "brandJunctionsInward"
        );

        return savedEntries
            ? JSON.parse(savedEntries)
            : [];
    });

    const [error, setError] = useState("");

    // ==================================================
    // SAVE DATA
    // ==================================================

    useEffect(() => {
        localStorage.setItem(
            "brandJunctionsInward",
            JSON.stringify(inwardEntries)
        );
    }, [inwardEntries]);

    // ==================================================
    // ANIMATIONS / RESPONSIVE CSS
    // ==================================================

    useEffect(() => {
        const style = document.createElement("style");

        style.innerHTML = `
      @keyframes inwardFade {
        from {
          opacity: 0;
          transform: translateY(18px);
        }

        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes inwardSlide {
        from {
          opacity: 0;
          transform: translateX(-15px);
        }

        to {
          opacity: 1;
          transform: translateX(0);
        }
      }

      @keyframes inwardPulse {
        0%, 100% {
          box-shadow: 0 0 0 rgba(255,101,0,0);
        }

        50% {
          box-shadow: 0 0 30px rgba(255,101,0,0.12);
        }
      }

      @keyframes inwardSpin {
        from {
          transform: rotate(0deg);
        }

        to {
          transform: rotate(360deg);
        }
      }

      @keyframes inwardShake {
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

      .inward-input:focus,
      .inward-select:focus {
        outline: none;
        border-color: #ff6500 !important;
        box-shadow: 0 0 0 4px rgba(255,101,0,0.08);
        background: rgba(255,101,0,0.045) !important;
      }

      .inward-add:hover {
        transform: translateY(-2px);
        box-shadow: 0 14px 30px rgba(255,101,0,0.25);
      }

      .inward-add:active {
        transform: scale(0.98);
      }

      .back-button:hover {
        background: rgba(255,255,255,0.08) !important;
        border-color: rgba(255,255,255,0.15) !important;
      }

      .delete-button:hover {
        background: rgba(255,70,70,0.10) !important;
        border-color: rgba(255,70,70,0.20) !important;
      }

      .stock-row:hover {
        background: rgba(255,255,255,0.025);
      }

      @media (max-width: 900px) {
        .inward-main {
          padding: 20px !important;
        }

        .form-grid {
          grid-template-columns: 1fr 1fr !important;
        }

        .form-button {
          grid-column: span 2 !important;
        }

        .summary-grid {
          grid-template-columns: repeat(2, 1fr) !important;
        }

        .content-grid {
          grid-template-columns: 1fr !important;
        }
      }

      @media (max-width: 600px) {
        .inward-header {
          margin: 10px !important;
          padding: 0 14px !important;
          height: 65px !important;
        }

        .header-branch {
          display: none !important;
        }

        .brand-name {
          font-size: 15px !important;
        }

        .header-logo {
          width: 38px !important;
          height: 38px !important;
        }

        .logout-text {
          display: none !important;
        }

        .inward-main {
          padding: 14px !important;
        }

        .page-title {
          font-size: 25px !important;
        }

        .form-grid {
          grid-template-columns: 1fr !important;
        }

        .form-button {
          grid-column: span 1 !important;
        }

        .summary-grid {
          grid-template-columns: 1fr 1fr !important;
          gap: 10px !important;
        }

        .summary-card {
          padding: 15px !important;
        }

        .summary-value {
          font-size: 21px !important;
        }

        .table-container {
          overflow-x: auto !important;
        }

        .inward-table {
          min-width: 650px !important;
        }

        .content-card {
          border-radius: 17px !important;
        }
      }

      @media (max-width: 360px) {
        .summary-grid {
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
    // ADD INWARD ENTRY
    // ==================================================

    const handleAddInward = (e) => {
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

        if (!date) {
            setError("Please select a date.");
            return;
        }

        const newEntry = {
            id: Date.now(),
            product,
            quantity: Number(quantity),
            date,
            createdAt: new Date().toISOString(),
        };

        setInwardEntries((previous) => [
            newEntry,
            ...previous,
        ]);

        // Reset product and quantity
        setProduct("");
        setQuantity("");
        setDate(getToday());
    };

    // ==================================================
    // DELETE ENTRY
    // ==================================================

    const handleDelete = (id) => {
        const confirmed = window.confirm(
            "Are you sure you want to delete this inward entry?"
        );

        if (!confirmed) return;

        setInwardEntries((previous) =>
            previous.filter((item) => item.id !== id)
        );
    };

    // ==================================================
    // TODAY
    // ==================================================

    const today = getToday();

    const todayEntries = inwardEntries.filter(
        (item) => item.date === today
    );

    // ==================================================
    // TOTAL PIECES
    // ==================================================

    const totalPieces = inwardEntries.reduce(
        (total, item) =>
            total + Number(item.quantity),
        0
    );

    const todayPieces = todayEntries.reduce(
        (total, item) =>
            total + Number(item.quantity),
        0
    );

    // ==================================================
    // PRODUCT-WISE STOCK
    // ==================================================

    const productSummary = useMemo(() => {
        return products
            .map((productName) => {
                const quantity = inwardEntries
                    .filter(
                        (item) =>
                            item.product === productName
                    )
                    .reduce(
                        (total, item) =>
                            total + Number(item.quantity),
                        0
                    );

                return {
                    product: productName,
                    quantity,
                };
            })
            .filter((item) => item.quantity > 0);
    }, [inwardEntries]);

    // ==================================================
    // FORMAT DATE
    // ==================================================

    const formatDate = (dateString) => {
        if (!dateString) return "-";

        const dateObject = new Date(
            `${dateString}T00:00:00`
        );

        return dateObject.toLocaleDateString(
            "en-IN",
            {
                day: "2-digit",
                month: "short",
                year: "numeric",
            }
        );
    };

    // ==================================================
    // LOGOUT
    // ==================================================

    const handleLogout = () => {
        localStorage.removeItem("isLoggedIn");
        localStorage.removeItem("loginUser");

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
                className="inward-header"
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
                    WebkitBackdropFilter: "blur(18px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    position: "sticky",
                    top: "15px",
                    zIndex: 50,
                    boxShadow:
                        "0 15px 40px rgba(0,0,0,0.22)",
                }}
            >
                {/* LEFT */}

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                    }}
                >
                    <div
                        className="header-logo"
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
                            className="brand-name"
                            style={{
                                fontSize: "18px",
                                fontWeight: "850",
                                letterSpacing: "-0.4px",
                            }}
                        >
                            BRAND JUNCTIONS
                        </div>

                        <div
                            className="header-branch"
                            style={{
                                fontSize: "9px",
                                color:
                                    "rgba(255,255,255,0.38)",
                                marginTop: "2px",
                                letterSpacing: "1px",
                                textTransform: "uppercase",
                            }}
                        >
                            Main Branch • Clothing Store
                        </div>
                    </div>
                </div>

                {/* RIGHT */}

                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "9px",
                    }}
                >
                    <button
                        className="back-button"
                        onClick={() => navigate("/dashboard")}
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
                            transition: "all 0.25s ease",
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
                        <span className="logout-text">
                            ⇥ Logout
                        </span>

                        <span
                            style={{
                                display: "none",
                            }}
                        >
                            ⇥
                        </span>
                    </button>
                </div>
            </header>

            {/* ==================================================
          MAIN
      ================================================== */}

            <main
                className="inward-main"
                style={{
                    maxWidth: "1400px",
                    margin: "0 auto",
                    padding: "25px",
                }}
            >
                {/* ==================================================
            PAGE TITLE
        ================================================== */}

                <section
                    style={{
                        marginBottom: "25px",
                        animation:
                            "inwardSlide 0.6s ease both",
                    }}
                >
                    <div
                        style={{
                            color: "#ff6500",
                            fontSize: "10px",
                            fontWeight: "800",
                            letterSpacing: "1.7px",
                            textTransform: "uppercase",
                            marginBottom: "8px",
                        }}
                    >
                        Inventory Management
                    </div>

                    <h1
                        className="page-title"
                        style={{
                            margin: 0,
                            fontSize: "31px",
                            fontWeight: "850",
                            letterSpacing: "-1px",
                        }}
                    >
                        Inward Material
                    </h1>

                    <p
                        style={{
                            margin: "8px 0 0",
                            color:
                                "rgba(255,255,255,0.38)",
                            fontSize: "13px",
                        }}
                    >
                        Add new clothing stock received at
                        your store.
                    </p>
                </section>

                {/* ==================================================
            SUMMARY
        ================================================== */}

                <section
                    className="summary-grid"
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "repeat(3, 1fr)",
                        gap: "14px",
                        marginBottom: "22px",
                    }}
                >
                    {/* TOTAL */}

                    <div
                        className="summary-card"
                        style={{
                            padding: "19px",
                            borderRadius: "17px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                            animation:
                                "inwardFade 0.5s ease 0.1s both",
                        }}
                    >
                        <div
                            style={{
                                color:
                                    "rgba(255,255,255,0.40)",
                                fontSize: "10px",
                                fontWeight: "750",
                            }}
                        >
                            TOTAL INWARD
                        </div>

                        <div
                            className="summary-value"
                            style={{
                                fontSize: "26px",
                                fontWeight: "850",
                                marginTop: "9px",
                            }}
                        >
                            {totalPieces}
                        </div>

                        <div
                            style={{
                                fontSize: "10px",
                                color:
                                    "rgba(255,255,255,0.28)",
                                marginTop: "3px",
                            }}
                        >
                            Pieces received
                        </div>
                    </div>

                    {/* TODAY */}

                    <div
                        className="summary-card"
                        style={{
                            padding: "19px",
                            borderRadius: "17px",
                            background:
                                "linear-gradient(145deg,rgba(255,101,0,0.13),rgba(255,101,0,0.025))",
                            border:
                                "1px solid rgba(255,101,0,0.16)",
                            animation:
                                "inwardFade 0.5s ease 0.2s both",
                            animationName:
                                "inwardFade, inwardPulse",
                            animationDuration:
                                "0.5s, 4s",
                            animationDelay:
                                "0.2s, 1s",
                            animationIterationCount:
                                "1, infinite",
                        }}
                    >
                        <div
                            style={{
                                color: "#ff7d2b",
                                fontSize: "10px",
                                fontWeight: "750",
                            }}
                        >
                            TODAY'S INWARD
                        </div>

                        <div
                            className="summary-value"
                            style={{
                                fontSize: "26px",
                                fontWeight: "850",
                                marginTop: "9px",
                            }}
                        >
                            {todayPieces}
                        </div>

                        <div
                            style={{
                                fontSize: "10px",
                                color:
                                    "rgba(255,255,255,0.28)",
                                marginTop: "3px",
                            }}
                        >
                            Received today
                        </div>
                    </div>

                    {/* ENTRIES */}

                    <div
                        className="summary-card"
                        style={{
                            padding: "19px",
                            borderRadius: "17px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                            animation:
                                "inwardFade 0.5s ease 0.3s both",
                        }}
                    >
                        <div
                            style={{
                                color:
                                    "rgba(255,255,255,0.40)",
                                fontSize: "10px",
                                fontWeight: "750",
                            }}
                        >
                            TOTAL ENTRIES
                        </div>

                        <div
                            className="summary-value"
                            style={{
                                fontSize: "26px",
                                fontWeight: "850",
                                marginTop: "9px",
                            }}
                        >
                            {inwardEntries.length}
                        </div>

                        <div
                            style={{
                                fontSize: "10px",
                                color:
                                    "rgba(255,255,255,0.28)",
                                marginTop: "3px",
                            }}
                        >
                            Stock transactions
                        </div>
                    </div>
                </section>

                {/* ==================================================
            ADD MATERIAL FORM
        ================================================== */}

                <section
                    className="content-card"
                    style={{
                        padding: "23px",
                        borderRadius: "21px",
                        background:
                            "rgba(255,255,255,0.035)",
                        border:
                            "1px solid rgba(255,255,255,0.07)",
                        marginBottom: "22px",
                        animation:
                            "inwardFade 0.6s ease 0.4s both",
                    }}
                >
                    <div
                        style={{
                            marginBottom: "19px",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "15px",
                                fontWeight: "800",
                            }}
                        >
                            Add New Stock
                        </div>

                        <div
                            style={{
                                fontSize: "10px",
                                color:
                                    "rgba(255,255,255,0.32)",
                                marginTop: "4px",
                            }}
                        >
                            Enter the material received
                            into the store.
                        </div>
                    </div>

                    {/* ERROR */}

                    {error && (
                        <div
                            style={{
                                padding: "11px 13px",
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
                                    "inwardShake 0.35s ease",
                            }}
                        >
                            ⚠ {error}
                        </div>
                    )}

                    <form
                        onSubmit={handleAddInward}
                        className="form-grid"
                        style={{
                            display: "grid",
                            gridTemplateColumns:
                                "1.4fr 0.8fr 1fr auto",
                            gap: "13px",
                            alignItems: "end",
                        }}
                    >
                        {/* PRODUCT */}

                        <div>
                            <label
                                style={{
                                    display: "block",
                                    fontSize: "10px",
                                    color:
                                        "rgba(255,255,255,0.50)",
                                    fontWeight: "750",
                                    marginBottom: "8px",
                                }}
                            >
                                PRODUCT
                            </label>

                            <select
                                className="inward-select"
                                value={product}
                                onChange={(e) => {
                                    setProduct(e.target.value);
                                    setError("");
                                }}
                                style={{
                                    width: "100%",
                                    height: "50px",
                                    borderRadius: "12px",
                                    padding: "0 13px",
                                    color: product
                                        ? "#ffffff"
                                        : "rgba(255,255,255,0.35)",
                                    background:
                                        "rgba(255,255,255,0.045)",
                                    border:
                                        "1px solid rgba(255,255,255,0.09)",
                                    fontSize: "12px",
                                    fontWeight: "600",
                                    transition: "all 0.25s ease",
                                    cursor: "pointer",
                                }}
                            >
                                <option
                                    value=""
                                    style={{
                                        background: "#11182f",
                                    }}
                                >
                                    Select Product
                                </option>

                                {products.map(
                                    (productName) => (
                                        <option
                                            key={productName}
                                            value={productName}
                                            style={{
                                                background:
                                                    "#11182f",
                                                color: "#ffffff",
                                            }}
                                        >
                                            {productName}
                                        </option>
                                    )
                                )}
                            </select>
                        </div>

                        {/* QUANTITY */}

                        <div>
                            <label
                                style={{
                                    display: "block",
                                    fontSize: "10px",
                                    color:
                                        "rgba(255,255,255,0.50)",
                                    fontWeight: "750",
                                    marginBottom: "8px",
                                }}
                            >
                                QUANTITY
                            </label>

                            <select
                                className="inward-select"
                                value={quantity}
                                onChange={(e) => {
                                    setQuantity(e.target.value);
                                    setError("");
                                }}
                                style={{
                                    width: "100%",
                                    height: "50px",
                                    borderRadius: "12px",
                                    padding: "0 13px",
                                    color: quantity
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
                                        background: "#11182f",
                                    }}
                                >
                                    Quantity
                                </option>

                                {Array.from(
                                    { length: 10000 },
                                    (_, index) => index + 1
                                ).map((number) => (
                                    <option
                                        key={number}
                                        value={number}
                                        style={{
                                            background:
                                                "#11182f",
                                            color: "#ffffff",
                                        }}
                                    >
                                        {number}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* DATE */}

                        <div>
                            <label
                                style={{
                                    display: "block",
                                    fontSize: "10px",
                                    color:
                                        "rgba(255,255,255,0.50)",
                                    fontWeight: "750",
                                    marginBottom: "8px",
                                }}
                            >
                                INWARD DATE
                            </label>

                            <input
                                className="inward-input"
                                type="date"
                                value={date}
                                onChange={(e) =>
                                    setDate(e.target.value)
                                }
                                style={{
                                    width: "100%",
                                    height: "50px",
                                    borderRadius: "12px",
                                    padding: "0 13px",
                                    color: "#ffffff",
                                    background:
                                        "rgba(255,255,255,0.045)",
                                    border:
                                        "1px solid rgba(255,255,255,0.09)",
                                    fontSize: "12px",
                                    fontWeight: "600",
                                    transition: "all 0.25s ease",
                                    colorScheme: "dark",
                                }}
                            />
                        </div>

                        {/* BUTTON */}

                        <button
                            className="inward-add form-button"
                            type="submit"
                            style={{
                                height: "50px",
                                padding: "0 22px",
                                borderRadius: "12px",
                                border: "none",
                                background:
                                    "linear-gradient(135deg,#ff6500,#e94e00)",
                                color: "#ffffff",
                                fontSize: "11px",
                                fontWeight: "800",
                                letterSpacing: "0.5px",
                                cursor: "pointer",
                                transition: "all 0.25s ease",
                                boxShadow:
                                    "0 8px 20px rgba(255,101,0,0.15)",
                                whiteSpace: "nowrap",
                            }}
                        >
                            + ADD MATERIAL
                        </button>
                    </form>
                </section>

                {/* ==================================================
            LOWER CONTENT
        ================================================== */}

                <section
                    className="content-grid"
                    style={{
                        display: "grid",
                        gridTemplateColumns:
                            "1.45fr 0.55fr",
                        gap: "17px",
                    }}
                >
                    {/* ==================================================
              INWARD HISTORY
          ================================================== */}

                    <div
                        className="content-card"
                        style={{
                            borderRadius: "21px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                            overflow: "hidden",
                            animation:
                                "inwardFade 0.7s ease 0.5s both",
                        }}
                    >
                        <div
                            style={{
                                padding: "20px 21px",
                                borderBottom:
                                    "1px solid rgba(255,255,255,0.06)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent:
                                    "space-between",
                            }}
                        >
                            <div>
                                <div
                                    style={{
                                        fontSize: "15px",
                                        fontWeight: "800",
                                    }}
                                >
                                    Inward History
                                </div>

                                <div
                                    style={{
                                        fontSize: "10px",
                                        color:
                                            "rgba(255,255,255,0.30)",
                                        marginTop: "4px",
                                    }}
                                >
                                    All stock received entries
                                </div>
                            </div>

                            <div
                                style={{
                                    padding: "6px 10px",
                                    borderRadius: "8px",
                                    background:
                                        "rgba(255,101,0,0.08)",
                                    color: "#ff7d2b",
                                    fontSize: "10px",
                                    fontWeight: "750",
                                }}
                            >
                                {inwardEntries.length} Entries
                            </div>
                        </div>

                        <div
                            className="table-container"
                            style={{
                                width: "100%",
                            }}
                        >
                            {inwardEntries.length === 0 ? (
                                <div
                                    style={{
                                        minHeight: "230px",
                                        display: "flex",
                                        flexDirection:
                                            "column",
                                        alignItems: "center",
                                        justifyContent:
                                            "center",
                                        color:
                                            "rgba(255,255,255,0.25)",
                                    }}
                                >
                                    <div
                                        style={{
                                            fontSize: "35px",
                                            marginBottom: "10px",
                                        }}
                                    >
                                        ◇
                                    </div>

                                    <div
                                        style={{
                                            fontSize: "12px",
                                            fontWeight: "650",
                                        }}
                                    >
                                        No inward material yet
                                    </div>

                                    <div
                                        style={{
                                            fontSize: "10px",
                                            marginTop: "5px",
                                        }}
                                    >
                                        Add your first stock entry
                                        above.
                                    </div>
                                </div>
                            ) : (
                                <table
                                    className="inward-table"
                                    style={{
                                        width: "100%",
                                        borderCollapse:
                                            "collapse",
                                    }}
                                >
                                    <thead>
                                        <tr>
                                            <th
                                                style={{
                                                    padding:
                                                        "13px 21px",
                                                    textAlign: "left",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize: "9px",
                                                    letterSpacing:
                                                        "0.8px",
                                                    fontWeight: "750",
                                                }}
                                            >
                                                PRODUCT
                                            </th>

                                            <th
                                                style={{
                                                    padding:
                                                        "13px 15px",
                                                    textAlign: "center",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize: "9px",
                                                    letterSpacing:
                                                        "0.8px",
                                                    fontWeight: "750",
                                                }}
                                            >
                                                QUANTITY
                                            </th>

                                            <th
                                                style={{
                                                    padding:
                                                        "13px 15px",
                                                    textAlign: "center",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize: "9px",
                                                    letterSpacing:
                                                        "0.8px",
                                                    fontWeight: "750",
                                                }}
                                            >
                                                DATE
                                            </th>

                                            <th
                                                style={{
                                                    padding:
                                                        "13px 21px",
                                                    textAlign: "right",
                                                    color:
                                                        "rgba(255,255,255,0.30)",
                                                    fontSize: "9px",
                                                    letterSpacing:
                                                        "0.8px",
                                                    fontWeight: "750",
                                                }}
                                            >
                                                ACTION
                                            </th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {inwardEntries.map(
                                            (item) => (
                                                <tr
                                                    className="stock-row"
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
                                                                "14px 21px",
                                                        }}
                                                    >
                                                        <div
                                                            style={{
                                                                display:
                                                                    "flex",
                                                                alignItems:
                                                                    "center",
                                                                gap: "10px",
                                                            }}
                                                        >
                                                            <div
                                                                style={{
                                                                    width: "34px",
                                                                    height: "34px",
                                                                    borderRadius:
                                                                        "10px",
                                                                    background:
                                                                        "rgba(255,101,0,0.08)",
                                                                    display:
                                                                        "flex",
                                                                    alignItems:
                                                                        "center",
                                                                    justifyContent:
                                                                        "center",
                                                                    fontSize:
                                                                        "13px",
                                                                    flexShrink: 0,
                                                                }}
                                                            >
                                                                ◇
                                                            </div>

                                                            <div
                                                                style={{
                                                                    fontSize:
                                                                        "12px",
                                                                    fontWeight:
                                                                        "700",
                                                                }}
                                                            >
                                                                {item.product}
                                                            </div>
                                                        </div>
                                                    </td>

                                                    <td
                                                        style={{
                                                            padding:
                                                                "14px 15px",
                                                            textAlign:
                                                                "center",
                                                        }}
                                                    >
                                                        <span
                                                            style={{
                                                                display:
                                                                    "inline-block",
                                                                minWidth:
                                                                    "38px",
                                                                padding:
                                                                    "6px 9px",
                                                                borderRadius:
                                                                    "8px",
                                                                background:
                                                                    "rgba(255,101,0,0.08)",
                                                                color:
                                                                    "#ff7d2b",
                                                                fontSize:
                                                                    "11px",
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
                                                                "14px 15px",
                                                            textAlign:
                                                                "center",
                                                            color:
                                                                "rgba(255,255,255,0.50)",
                                                            fontSize:
                                                                "10px",
                                                        }}
                                                    >
                                                        {formatDate(
                                                            item.date
                                                        )}
                                                    </td>

                                                    <td
                                                        style={{
                                                            padding:
                                                                "14px 21px",
                                                            textAlign:
                                                                "right",
                                                        }}
                                                    >
                                                        <button
                                                            className="delete-button"
                                                            onClick={() =>
                                                                handleDelete(
                                                                    item.id
                                                                )
                                                            }
                                                            style={{
                                                                width:
                                                                    "32px",
                                                                height:
                                                                    "32px",
                                                                borderRadius:
                                                                    "9px",
                                                                border:
                                                                    "1px solid rgba(255,255,255,0.06)",
                                                                background:
                                                                    "transparent",
                                                                color:
                                                                    "rgba(255,255,255,0.35)",
                                                                cursor:
                                                                    "pointer",
                                                                transition:
                                                                    "all 0.2s ease",
                                                            }}
                                                            title="Delete"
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
              PRODUCT SUMMARY
          ================================================== */}

                    <div
                        className="content-card"
                        style={{
                            borderRadius: "21px",
                            background:
                                "rgba(255,255,255,0.035)",
                            border:
                                "1px solid rgba(255,255,255,0.07)",
                            overflow: "hidden",
                            animation:
                                "inwardFade 0.7s ease 0.6s both",
                        }}
                    >
                        <div
                            style={{
                                padding: "20px 20px 15px",
                                borderBottom:
                                    "1px solid rgba(255,255,255,0.06)",
                            }}
                        >
                            <div
                                style={{
                                    fontSize: "15px",
                                    fontWeight: "800",
                                }}
                            >
                                Stock Summary
                            </div>

                            <div
                                style={{
                                    fontSize: "10px",
                                    color:
                                        "rgba(255,255,255,0.30)",
                                    marginTop: "4px",
                                }}
                            >
                                Product-wise inward quantity
                            </div>
                        </div>

                        {productSummary.length === 0 ? (
                            <div
                                style={{
                                    minHeight: "200px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent:
                                        "center",
                                    color:
                                        "rgba(255,255,255,0.25)",
                                    fontSize: "11px",
                                    padding: "20px",
                                    textAlign: "center",
                                }}
                            >
                                Stock summary will appear
                                here after adding material.
                            </div>
                        ) : (
                            <div
                                style={{
                                    padding: "5px 20px 10px",
                                }}
                            >
                                {productSummary.map(
                                    (item, index) => (
                                        <div
                                            key={item.product}
                                            style={{
                                                minHeight: "53px",
                                                display: "flex",
                                                alignItems:
                                                    "center",
                                                justifyContent:
                                                    "space-between",
                                                borderBottom:
                                                    index ===
                                                        productSummary.length -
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
                                                    gap: "9px",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "6px",
                                                        height: "6px",
                                                        borderRadius:
                                                            "50%",
                                                        background:
                                                            "#ff6500",
                                                    }}
                                                />

                                                <span
                                                    style={{
                                                        fontSize:
                                                            "11px",
                                                        color:
                                                            "rgba(255,255,255,0.68)",
                                                    }}
                                                >
                                                    {item.product}
                                                </span>
                                            </div>

                                            <span
                                                style={{
                                                    fontSize:
                                                        "12px",
                                                    fontWeight:
                                                        "800",
                                                }}
                                            >
                                                {item.quantity}
                                            </span>
                                        </div>
                                    )
                                )}
                            </div>
                        )}
                    </div>
                </section>

                {/* ==================================================
            FOOTER
        ================================================== */}

                <div
                    style={{
                        textAlign: "center",
                        padding:
                            "28px 0 12px",
                        color:
                            "rgba(255,255,255,0.17)",
                        fontSize: "9px",
                        letterSpacing: "1px",
                    }}
                >
                    BRAND JUNCTIONS • INVENTORY MANAGEMENT
                </div>
            </main>
        </div>
    );
};

export default InwardMaterialScreen;
