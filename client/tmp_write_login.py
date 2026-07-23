from pathlib import Path
content = '''import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [errors, setErrors] = useState({ email: "", password: "" });

  const validate = () => {
    const nextErrors = { email: "", password: "" };

    if (!email.trim()) {
      nextErrors.email = "Email is required.";
    } else if (!/^\\S+@\\S+\\.\\S+$/.test(email.trim())) {
      nextErrors.email = "Enter a valid email.";
    }

    if (!password.trim()) {
      nextErrors.password = "Password is required.";
    }

    setErrors(nextErrors);
    return !nextErrors.email && !nextErrors.password;
  };

  const handleLogin = async (event) => {
    event.preventDefault();
    setMessage(null);

    if (!validate()) {
      return;
    }

    setLoading(true);

    try {
      await login({ email: email.trim(), password });
      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error?.response?.data?.message || error.message || "Unable to login."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#f4f7fb",
        padding: "32px 16px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "440px" }}>
        <div style={{ textAlign: "center", marginBottom: "28px" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "32px",
              lineHeight: 1.05,
              color: "#0f172a",
            }}
          >
            Document Verify
          </h1>
          <p
            style={{
              margin: "12px auto 0",
              maxWidth: "320px",
              color: "#475569",
              fontSize: "15px",
              lineHeight: 1.75,
            }}
          >
            Controlled Document Approval System
          </p>
        </div>

        <form
          onSubmit={handleLogin}
          style={{
            background: "#ffffff",
            padding: "30px 28px",
            borderRadius: "18px",
            boxShadow: "0 24px 60px rgba(15, 23, 42, 0.08)",
            border: "1px solid rgba(148, 163, 184, 0.16)",
          }}
          noValidate
        >
          <div style={{ display: "grid", gap: "18px" }}>
            <div>
              <label
                htmlFor="login-email"
                style={{
                  display: "block",
                  marginBottom: "10px",
                  color: "#334155",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                Email
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                style={{
                  width: "100%",
                  borderRadius: "12px",
                  border: "1px solid #cbd5e1",
                  padding: "12px 14px",
                  fontSize: "15px",
                  color: "#0f172a",
                  background: "#f8fafc",
                  outline: "none",
                }}
              />
              {errors.email && (
                <p
                  style={{
                    margin: "8px 0 0",
                    color: "#dc2626",
                    fontSize: "13px",
                  }}
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="login-password"
                style={{
                  display: "block",
                  marginBottom: "10px",
                  color: "#334155",
                  fontSize: "14px",
                  fontWeight: 600,
                }}
              >
                Password
              </label>
              <input
                id="login-password"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                style={{
                  width: "100%",
                  borderRadius: "12px",
                  border: "1px solid #cbd5e1",
                  padding: "12px 14px",
                  fontSize: "15px",
                  color: "#0f172a",
                  background: "#f8fafc",
                  outline: "none",
                }}
              />
              {errors.password && (
                <p
                  style={{
                    margin: "8px 0 0",
                    color: "#dc2626",
                    fontSize: "13px",
                  }}
                >
                  {errors.password}
                </p>
              )}
            </div>

            {message && (
              <div
                style={{
                  padding: "14px 16px",
                  background: "#fef2f2",
                  color: "#991b1b",
                  borderRadius: "12px",
                  border: "1px solid #fecaca",
                  fontSize: "14px",
                }}
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              style={{
                width: "100%",
                borderRadius: "12px",
                padding: "14px 16px",
                fontSize: "16px",
                fontWeight: 700,
                color: "#ffffff",
                background: "#2563eb",
                border: "none",
                cursor: loading ? "not-allowed" : "pointer",
                opacity: loading ? 0.9 : 1,
              }}
            >
              {loading ? "Signing in..." : "Login"}
            </button>
          </div>

          <p
            style={{
              margin: "24px 0 0",
              fontSize: "14px",
              color: "#475569",
              textAlign: "center",
            }}
          >
            Don&apos;t have an account?{' '}
            <Link
              to="/register"
              style={{
                color: "#2563eb",
                fontWeight: 600,
                textDecoration: "none",
              }}
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Login;
'''
Path('src/pages/Login.jsx').write_text(content, encoding='utf-8')"