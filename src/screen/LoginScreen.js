
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginScreen = () => {
  const navigate = useNavigate();

  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [focusedField, setFocusedField] = useState("");

  // --------------------------------------------------
  // HARD-CODED LOGIN CREDENTIALS
  // --------------------------------------------------
  const VALID_LOGIN_ID = "admin";
  const VALID_PASSWORD = "123456";

  // --------------------------------------------------
  // ANIMATIONS
  // --------------------------------------------------
  useEffect(() => {
    const style = document.createElement("style");

    style.innerHTML = `
      @keyframes loginFadeIn {
        from {
          opacity: 0;
          transform: translateY(30px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      @keyframes logoFloat {
        0%, 100% {
          transform: translateY(0px);
        }
        50% {
          transform: translateY(-8px);
        }
      }

      @keyframes backgroundMove {
        0% {
          transform: translate(0px, 0px) scale(1);
        }
        50% {
          transform: translate(30px, -20px) scale(1.08);
        }
        100% {
          transform: translate(0px, 0px) scale(1);
        }
      }

      @keyframes backgroundMoveTwo {
        0% {
          transform: translate(0px, 0px) scale(1);
        }
        50% {
          transform: translate(-25px, 25px) scale(1.1);
        }
        100% {
          transform: translate(0px, 0px) scale(1);
        }
      }

      @keyframes spin {
        from {
          transform: rotate(0deg);
        }
        to {
          transform: rotate(360deg);
        }
      }

      @keyframes pulse {
        0%, 100% {
          opacity: 0.5;
          transform: scale(1);
        }
        50% {
          opacity: 1;
          transform: scale(1.05);
        }
      }

      @keyframes shake {
        0%, 100% {
          transform: translateX(0);
        }
        20% {
          transform: translateX(-6px);
        }
        40% {
          transform: translateX(6px);
        }
        60% {
          transform: translateX(-4px);
        }
        80% {
          transform: translateX(4px);
        }
      }

      @keyframes buttonShine {
        0% {
          left: -100%;
        }
        100% {
          left: 150%;
        }
      }

      * {
        box-sizing: border-box;
      }

      html, body, #root {
        margin: 0;
        padding: 0;
        min-height: 100%;
        width: 100%;
      }

      body {
        font-family:
          Inter,
          -apple-system,
          BlinkMacSystemFont,
          "Segoe UI",
          sans-serif;
      }

      .login-input::placeholder {
        color: rgba(255,255,255,0.35);
      }

      .login-input:focus {
        outline: none;
      }

      .login-button:hover {
        transform: translateY(-2px);
        box-shadow:
          0 15px 35px rgba(255,101,0,0.30),
          0 5px 15px rgba(0,0,0,0.20);
      }

      .login-button:active {
        transform: translateY(0px) scale(0.98);
      }

      .password-toggle:hover {
        color: #ff6500 !important;
      }

      @media (max-width: 700px) {
        .login-page {
          padding: 20px !important;
        }

        .login-card {
          width: 100% !important;
          padding: 32px 24px !important;
          border-radius: 24px !important;
        }

        .brand-title {
          font-size: 27px !important;
        }

        .brand-subtitle {
          font-size: 12px !important;
        }

        .welcome-title {
          font-size: 25px !important;
        }

        .login-logo {
          width: 70px !important;
          height: 70px !important;
        }
      }

      @media (max-width: 380px) {
        .login-card {
          padding: 26px 18px !important;
        }

        .brand-title {
          font-size: 24px !important;
        }

        .welcome-title {
          font-size: 22px !important;
        }
      }
    `;

    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  // --------------------------------------------------
  // LOGIN FUNCTION
  // --------------------------------------------------
  const handleLogin = (e) => {
    e.preventDefault();

    setError("");

    if (!loginId.trim() || !password.trim()) {
      setError("Please enter your Login ID and Password.");
      return;
    }

    setLoading(true);

    // Small delay for a smooth login experience
    setTimeout(() => {
      if (
        loginId.trim() === VALID_LOGIN_ID &&
        password === VALID_PASSWORD
      ) {
        // Save login status
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("loginUser", loginId.trim());

        // Navigate to Dashboard
        navigate("/dashboard", { replace: true });
      } else {
        setLoading(false);
        setError("Invalid Login ID or Password.");
      }
    }, 800);
  };

  // --------------------------------------------------
  // INPUT STYLES
  // --------------------------------------------------
  const getInputStyle = (field) => ({
    width: "100%",
    height: "54px",
    borderRadius: "14px",
    border:
      focusedField === field
        ? "1px solid #ff6500"
        : "1px solid rgba(255,255,255,0.10)",
    background:
      focusedField === field
        ? "rgba(255,101,0,0.06)"
        : "rgba(255,255,255,0.045)",
    color: "#ffffff",
    padding: field === "password" ? "0 52px 0 48px" : "0 18px 0 48px",
    fontSize: "15px",
    fontWeight: "500",
    transition: "all 0.25s ease",
    boxShadow:
      focusedField === field
        ? "0 0 0 4px rgba(255,101,0,0.08)"
        : "none",
  });

  return (
    <div
      className="login-page"
      style={{
        minHeight: "100vh",
        width: "100%",
        background: "#0a1024",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "30px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* --------------------------------------------------
          BACKGROUND DECORATION
      -------------------------------------------------- */}

      <div
        style={{
          position: "absolute",
          width: "420px",
          height: "420px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,101,0,0.18), transparent 68%)",
          top: "-160px",
          left: "-100px",
          animation: "backgroundMove 8s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(35,70,150,0.22), transparent 68%)",
          bottom: "-220px",
          right: "-130px",
          animation: "backgroundMoveTwo 10s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "180px",
          height: "180px",
          borderRadius: "50%",
          border: "1px solid rgba(255,101,0,0.10)",
          top: "15%",
          right: "12%",
          animation: "pulse 5s ease-in-out infinite",
        }}
      />

      <div
        style={{
          position: "absolute",
          width: "120px",
          height: "120px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.06)",
          bottom: "20%",
          left: "10%",
          animation: "pulse 4s ease-in-out infinite",
        }}
      />

      {/* --------------------------------------------------
          LOGIN CARD
      -------------------------------------------------- */}

      <div
        className="login-card"
        style={{
          width: "440px",
          maxWidth: "100%",
          padding: "42px 42px 34px",
          borderRadius: "30px",
          position: "relative",
          zIndex: 2,
          background:
            "linear-gradient(145deg, rgba(23,32,65,0.96), rgba(10,16,36,0.97))",
          border: "1px solid rgba(255,255,255,0.10)",
          boxShadow:
            "0 35px 90px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.05)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          animation: "loginFadeIn 0.8s ease forwards",
        }}
      >
        {/* Orange top line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "15%",
            width: "70%",
            height: "2px",
            background:
              "linear-gradient(90deg, transparent, #ff6500, transparent)",
            borderRadius: "100%",
          }}
        />

        {/* --------------------------------------------------
            LOGO
        -------------------------------------------------- */}

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginBottom: "20px",
          }}
        >
          <div
            className="login-logo"
            style={{
              width: "82px",
              height: "82px",
              borderRadius: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background:
                "linear-gradient(145deg, #ff6500, #e94e00)",
              boxShadow:
                "0 15px 35px rgba(255,101,0,0.25)",
              animation: "logoFloat 3.5s ease-in-out infinite",
              position: "relative",
            }}
          >
            {/* Replace this with your actual shop logo */}
            <div
              style={{
                width: "58px",
                height: "58px",
                borderRadius: "18px",
                border: "2px solid rgba(255,255,255,0.75)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
                fontSize: "25px",
                fontWeight: "900",
                letterSpacing: "-1px",
              }}
            >
              BJ
            </div>
          </div>
        </div>

        {/* --------------------------------------------------
            BRAND
        -------------------------------------------------- */}

        <div
          style={{
            textAlign: "center",
            marginBottom: "32px",
          }}
        >
          <div
            className="brand-title"
            style={{
              color: "#ffffff",
              fontSize: "30px",
              fontWeight: "800",
              letterSpacing: "-1px",
              lineHeight: "1.1",
            }}
          >
             BRANDED JUNCTIONS
          </div>

          <div
            className="brand-subtitle"
            style={{
              marginTop: "8px",
              color: "rgba(255,255,255,0.45)",
              fontSize: "13px",
              fontWeight: "500",
              letterSpacing: "2px",
              textTransform: "uppercase",
            }}
          >
            Shop Management System
          </div>
        </div>

        {/* --------------------------------------------------
            WELCOME
        -------------------------------------------------- */}

        <div
          style={{
            marginBottom: "24px",
          }}
        >
          <div
            className="welcome-title"
            style={{
              color: "#ffffff",
              fontSize: "27px",
              fontWeight: "750",
              marginBottom: "7px",
            }}
          >
            Welcome back 👋
          </div>

          <div
            style={{
              color: "rgba(255,255,255,0.45)",
              fontSize: "13px",
              lineHeight: "1.5",
            }}
          >
            Sign in to manage your shop inventory and sales.
          </div>
        </div>

        {/* --------------------------------------------------
            ERROR
        -------------------------------------------------- */}

        {error && (
          <div
            style={{
              padding: "12px 14px",
              marginBottom: "18px",
              borderRadius: "12px",
              background: "rgba(255,70,70,0.08)",
              border: "1px solid rgba(255,70,70,0.20)",
              color: "#ff8b8b",
              fontSize: "12px",
              fontWeight: "600",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              animation: "shake 0.4s ease",
            }}
          >
            <span style={{ fontSize: "15px" }}>⚠</span>
            {error}
          </div>
        )}

        {/* --------------------------------------------------
            LOGIN FORM
        -------------------------------------------------- */}

        <form onSubmit={handleLogin}>
          {/* LOGIN ID */}

          <div style={{ marginBottom: "18px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "9px",
                color: "rgba(255,255,255,0.72)",
                fontSize: "12px",
                fontWeight: "700",
                letterSpacing: "0.4px",
              }}
            >
              LOGIN ID
            </label>

            <div style={{ position: "relative" }}>
              <span
                style={{
                  position: "absolute",
                  left: "17px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color:
                    focusedField === "loginId"
                      ? "#ff6500"
                      : "rgba(255,255,255,0.35)",
                  fontSize: "18px",
                  transition: "0.25s ease",
                  zIndex: 1,
                }}
              >
                ◉
              </span>

              <input
                className="login-input"
                type="text"
                value={loginId}
                onChange={(e) => {
                  setLoginId(e.target.value);
                  setError("");
                }}
                onFocus={() => setFocusedField("loginId")}
                onBlur={() => setFocusedField("")}
                placeholder="Enter your login ID"
                autoComplete="username"
                style={getInputStyle("loginId")}
              />
            </div>
          </div>

          {/* PASSWORD */}

          <div style={{ marginBottom: "25px" }}>
            <label
              style={{
                display: "block",
                marginBottom: "9px",
                color: "rgba(255,255,255,0.72)",
                fontSize: "12px",
                fontWeight: "700",
                letterSpacing: "0.4px",
              }}
            >
              PASSWORD
            </label>

            <div style={{ position: "relative" }}>
              <span
                style={{
                  position: "absolute",
                  left: "17px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  color:
                    focusedField === "password"
                      ? "#ff6500"
                      : "rgba(255,255,255,0.35)",
                  fontSize: "17px",
                  zIndex: 1,
                  transition: "0.25s ease",
                }}
              >
                ◆
              </span>

              <input
                className="login-input"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  setError("");
                }}
                onFocus={() => setFocusedField("password")}
                onBlur={() => setFocusedField("")}
                placeholder="Enter your password"
                autoComplete="current-password"
                style={getInputStyle("password")}
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                style={{
                  position: "absolute",
                  right: "15px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  color: "rgba(255,255,255,0.35)",
                  cursor: "pointer",
                  fontSize: "12px",
                  fontWeight: "700",
                  padding: "5px",
                  transition: "0.2s ease",
                }}
              >
                {showPassword ? "HIDE" : "SHOW"}
              </button>
            </div>
          </div>

          {/* LOGIN BUTTON */}

          <button
            type="submit"
            disabled={loading}
            className="login-button"
            style={{
              width: "100%",
              height: "56px",
              borderRadius: "15px",
              border: "none",
              cursor: loading ? "not-allowed" : "pointer",
              position: "relative",
              overflow: "hidden",
              background: loading
                ? "linear-gradient(135deg, #b94700, #d95600)"
                : "linear-gradient(135deg, #ff6500, #e94e00)",
              color: "#ffffff",
              fontSize: "14px",
              fontWeight: "800",
              letterSpacing: "0.7px",
              boxShadow:
                "0 10px 25px rgba(255,101,0,0.22)",
              transition: "all 0.25s ease",
            }}
          >
            {!loading && (
              <span
                style={{
                  position: "absolute",
                  top: 0,
                  left: "-100%",
                  width: "50%",
                  height: "100%",
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.20), transparent)",
                  transform: "skewX(-20deg)",
                  animation: "buttonShine 3s infinite",
                }}
              />
            )}

            {loading ? (
              <span
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "10px",
                }}
              >
                <span
                  style={{
                    width: "17px",
                    height: "17px",
                    borderRadius: "50%",
                    border: "2px solid rgba(255,255,255,0.35)",
                    borderTopColor: "#ffffff",
                    animation: "spin 0.7s linear infinite",
                  }}
                />
                SIGNING IN...
              </span>
            ) : (
              <span
                style={{
                  position: "relative",
                  zIndex: 2,
                }}
              >
                SIGN IN →
              </span>
            )}
          </button>
        </form>

        {/* --------------------------------------------------
            DEMO CREDENTIAL INFO
        -------------------------------------------------- */}

        <div
          style={{
            marginTop: "22px",
            padding: "12px 14px",
            borderRadius: "12px",
            background: "rgba(255,255,255,0.025)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          <div
            style={{
              color: "rgba(255,255,255,0.32)",
              fontSize: "10px",
              fontWeight: "700",
              letterSpacing: "1px",
              marginBottom: "6px",
              textTransform: "uppercase",
            }}
          >
            Demo Access
          </div>

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              gap: "10px",
              fontSize: "11px",
            }}
          >
            <span style={{ color: "rgba(255,255,255,0.45)" }}>
              ID: <b style={{ color: "rgba(255,255,255,0.75)" }}>admin</b>
            </span>

            <span style={{ color: "rgba(255,255,255,0.45)" }}>
              Password:{" "}
              <b style={{ color: "rgba(255,255,255,0.75)" }}>
                123456
              </b>
            </span>
          </div>
        </div>

        {/* --------------------------------------------------
            FOOTER
        -------------------------------------------------- */}

        <div
          style={{
            marginTop: "25px",
            textAlign: "center",
            color: "rgba(255,255,255,0.22)",
            fontSize: "10px",
            letterSpacing: "0.5px",
          }}
        >
          © {new Date().getFullYear()} Shop Management System
        </div>
      </div>
    </div>
  );
};

export default LoginScreen;

