import { useEffect, useState } from "react";

const empty = { name: "", description: "", price: "" };

export default function ProductForm({ open, mode, initialValue, onCancel, onSubmit }) {
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (open) {
      setForm({
        name: initialValue?.name ?? "",
        description: initialValue?.description ?? "",
        price: initialValue?.price ?? "",
      });
      setErrors({});
    }
  }, [open, initialValue]);

  if (!open) return null;

  function validate(next) {
    const e = {};
    if (!next.name?.trim()) e.name = "El nombre es obligatorio";
    const priceNum = Number(next.price);
    if (next.price === "" || Number.isNaN(priceNum)) e.price = "El precio es obligatorio";
    else if (priceNum < 0) e.price = "El precio no puede ser negativo";
    return e;
  }

  function handleChange(ev) {
    const { name, value } = ev.target;
    const next = { ...form, [name]: value };
    setForm(next);
    setErrors(validate(next));
  }

  function handleSubmit(ev) {
    ev.preventDefault();
    const e = validate(form);
    setErrors(e);
    if (Object.keys(e).length > 0) return;

    onSubmit({
      name: form.name.trim(),
      description: form.description?.trim() || null,
      price: Number(form.price),
    });
  }

  const title = mode === "edit" ? "Editar producto" : "Crear producto";

  return (
    <div style={styles.backdrop}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button onClick={onCancel} style={styles.xBtn}>✕</button>
        </div>

        <form onSubmit={handleSubmit} style={{ display: "grid", gap: 12 }}>
          <label style={styles.label}>
            Nombre
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              style={styles.input}
              placeholder="Ej. Viaje a Roma"
            />
            {errors.name && <small style={styles.err}>{errors.name}</small>}
          </label>

          <label style={styles.label}>
            Descripción
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              style={styles.input}
              placeholder="Ej. 3 noches + tour"
            />
          </label>

          <label style={styles.label}>
            Precio
            <input
              name="price"
              value={form.price}
              onChange={handleChange}
              style={styles.input}
              placeholder="Ej. 499.99"
              inputMode="decimal"
            />
            {errors.price && <small style={styles.err}>{errors.price}</small>}
          </label>

          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button type="button" onClick={onCancel} style={styles.btnSecondary}>
              Cancelar
            </button>
            <button type="submit" style={styles.btnPrimary}>
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const styles = {
  backdrop: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.45)",
    display: "grid",
    placeItems: "center",
    padding: 16,
    zIndex: 999,
  },
  modal: {
    width: "min(520px, 100%)",
    background: "#111827",
    border: "1px solid #374151",
    borderRadius: 12,
    padding: 16,
    color: "#e5e7eb",
    boxShadow: "0 10px 30px rgba(0,0,0,0.35)",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  xBtn: {
    border: "none",
    background: "transparent",
    color: "#e5e7eb",
    cursor: "pointer",
    fontSize: 18,
  },
  label: { display: "grid", gap: 6, fontSize: 14 },
  input: {
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #374151",
    background: "#0b1220",
    color: "#e5e7eb",
    outline: "none",
  },
  err: { color: "#fca5a5" },
  btnPrimary: {
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #2563eb",
    background: "#2563eb",
    color: "white",
    cursor: "pointer",
  },
  btnSecondary: {
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid #374151",
    background: "#111827",
    color: "#e5e7eb",
    cursor: "pointer",
  },
};
