import dotenv from "dotenv";

dotenv.config(); // 👈 carga las variables del .env

const CLIENT_ID = process.env.ZOOM_CLIENT_ID;
const CLIENT_SECRET = process.env.ZOOM_CLIENT_SECRET;
const ACCOUNT_ID = process.env.ZOOM_ACCOUNT_ID;

const getAccessToken = async function() {
  // Verificar si todas las credenciales están configuradas
  if (!CLIENT_ID || !CLIENT_SECRET || !ACCOUNT_ID) {
    console.warn("⚠️  Advertencia: Credenciales de Zoom no configuradas. La funcionalidad de videollamadas no estará disponible.");
    return null;
  }

  const tokenUrl = "https://zoom.us/oauth/token";
  const auth = Buffer.from(`${CLIENT_ID}:${CLIENT_SECRET}`).toString("base64");

  const res = await fetch(
    `${tokenUrl}?grant_type=account_credentials&account_id=${ACCOUNT_ID}`,
    {
      method: "POST",
      headers: {
        "Authorization": `Basic ${auth}`,
      },
    }
  );

  if (!res.ok) {
    throw new Error(`Error obteniendo token: ${res.status} ${res.statusText}`);
  }

  const data = await res.json();
  return data.access_token;
}

// Solo intentar obtener el token si todas las credenciales están configuradas
if (CLIENT_ID && CLIENT_SECRET && ACCOUNT_ID) {
  getAccessToken().then(token => {
    if (token) {
      console.log("✅ Token generado:", token);
    }
  }).catch(err => {
    console.error("❌ Error al obtener token de Zoom:", err.message);
  });
}

export { getAccessToken };