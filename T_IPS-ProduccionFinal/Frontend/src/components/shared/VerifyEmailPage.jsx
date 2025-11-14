// Puedes llamarlo VerifyEmailPage.jsx o .tsx si usas TypeScript
import { useEffect, useRef, useState } from "react";
import api from "../../api/axios";

const VerifyEmailPage = () => {
  const [status, setStatus] = useState("Verificando...");
  const [error, setError] = useState("");
  const hasRequestedRef = useRef(false); // flag para evitar peticiones duplicadas

  useEffect(() => {
    if (hasRequestedRef.current) return;
    hasRequestedRef.current = true; // Se marca que ya se realizó la petición

    const params = new URLSearchParams(window.location.search);
    const token = params.get("token");

    if (!token) {
      setStatus("");
      setError("Token de verificación no encontrado.");
      return;
    }

    api
      .patch("/api/verify-email", { token })
      .then((res) => {
        setStatus(res.data.message || "Cuenta verificada exitosamente.");
        setError("");
      })
      .catch((err) => {
        setStatus("");
        setError(
          err.response?.data?.error ||
            "Error al verificar la cuenta. Intenta nuevamente."
        );
      });
  }, []);

  return (
    <div style={{ maxWidth: 400, margin: "60px auto", textAlign: "center" }}>
      <h2>Verificación de cuenta</h2>
      {status && (
        <div style={{ color: "green", margin: "20px 0" }}>{status}</div>
      )}
      {error && (
        <div style={{ color: "red", margin: "20px 0" }}>{error}</div>
      )}
    </div>
  );
};

export default VerifyEmailPage;