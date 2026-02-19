import { useEffect, useMemo, useState } from 'react'
import ProductForm from "./ProductForm.jsx";
import { createProduct, deleteProduct, getProducts, updateProduct } from "./api.js";
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

export default function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [q, setQ] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create"); // create | edit
  const [selected, setSelected] = useState(null);

  async function load() {
    setLoading(true);
    setErr("");
    try {
      const data = await getProducts();
      setProducts(Array.isArray(data) ? data : []);
    } catch (e) {
      setErr(e?.message || "Error cargando productos");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return products;
    return products.filter(p =>
      (p.name || "").toLowerCase().includes(term) ||
      (p.description || "").toLowerCase().includes(term)
    );
  }, [products, q]);

  function openCreate() {
    setModalMode("create");
    setSelected(null);
    setModalOpen(true);
  }

  function openEdit(p) {
    setModalMode("edit");
    setSelected(p);
    setModalOpen(true);
  }

  async function handleSubmit(payload) {
    setErr("");
    try {
      if (modalMode === "create") {
        await createProduct(payload);
      } else {
        await updateProduct(selected.id, payload);
      }
      setModalOpen(false);
      await load();
    } catch (e) {
      setErr(e?.error || e?.message || "Error guardando");
    }
  }

  async function handleDelete(p) {
    const ok = confirm(`¿Borrar "${p.name}"?`);
    if (!ok) return;
    setErr("");
    try {
      await deleteProduct(p.id);
      await load();
    } catch (e) {
      setErr(e?.message || "Error borrando");
    }
  }

  return (
    <div className="page">
      <header className="header">
        <div>
          <h1>Productos</h1>
          <p className="muted">CRUD desde /api/products</p>
        </div>
        <button className="btn primary" onClick={openCreate}>+ Nuevo</button>
      </header>

      <section className="toolbar">
        <input
          className="input"
          placeholder="Buscar por nombre o descripción…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <button className="btn" onClick={load} disabled={loading}>Recargar</button>
      </section>

      {err && <div className="alert">{err}</div>}

      <section className="card">
        {loading ? (
          <div className="muted">Cargando…</div>
        ) : filtered.length === 0 ? (
          <div className="muted">No hay productos.</div>
        ) : (
          <div className="tableWrap">
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: 80 }}>ID</th>
                  <th>Nombre</th>
                  <th>Descripción</th>
                  <th style={{ width: 140, textAlign: "right" }}>Precio</th>
                  <th style={{ width: 190 }}></th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id}>
                    <td className="muted">{p.id}</td>
                    <td><b>{p.name}</b></td>
                    <td className="muted">{p.description || "-"}</td>
                    <td style={{ textAlign: "right" }}>
                      {Number(p.price).toFixed(2)}
                    </td>
                    <td style={{ textAlign: "right" }}>
                      <button className="btn" onClick={() => openEdit(p)}>Editar</button>
                      <button className="btn danger" onClick={() => handleDelete(p)}>Borrar</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <ProductForm
        open={modalOpen}
        mode={modalMode}
        initialValue={selected}
        onCancel={() => setModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </div>
  );
}