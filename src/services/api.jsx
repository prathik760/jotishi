const BASE_URL =
  import.meta.env.MODE === "development"
    ? "/api" // Vite proxy
    : "https://backend.jotish.in/backend_dev"; // Production

export async function fetchTableData(payload) {
  try {
    const res = await fetch(`${BASE_URL}/gettabledata.php`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
    return await res.json();
  } catch (err) {
    console.error("API Error:", err);
    throw err;
  }
}
