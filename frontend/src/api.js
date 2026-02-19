const API_BASE = import.meta.env.VITE_API_BASE_URL || "/api";


export async function getProducts() {
  const res = await fetch(`${API_BASE}/product`);
  if (!res.ok) throw new Error("Error cargando productos");
  return res.json();
}

export async function createProduct(payload) {
  const res = await fetch(`${API_BASE}/product`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw await res.json().catch(() => new Error("Error creando producto"));
  return res.json();
}

export async function updateProduct(id, payload) {
  const res = await fetch(`${API_BASE}/product/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  if (!res.ok) throw await res.json().catch(() => new Error("Error actualizando producto"));
  return res.json();
}

export async function deleteProduct(id) {
  const res = await fetch(`${API_BASE}/product/${id}`, { method: "DELETE" });
  if (!res.ok) throw new Error("Error borrando producto");
}
