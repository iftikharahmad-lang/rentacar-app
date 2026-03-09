import { useState } from "react";

const initialCars = [
  { id: 1, name: "Toyota Corolla", plate: "ABC-123", year: 2021, color: "White", rate: 3500, status: "available", image: "🚗" },
  { id: 2, name: "Honda Civic", plate: "XYZ-456", year: 2022, color: "Silver", rate: 4000, status: "rented", image: "🚙" },
  { id: 3, name: "Suzuki Alto", plate: "LMN-789", year: 2020, color: "Red", rate: 2500, status: "available", image: "🚘" },
  { id: 4, name: "Toyota Prado", plate: "PQR-321", year: 2023, color: "Black", rate: 8000, status: "maintenance", image: "🚐" },
];

const initialCustomers = [
  { id: 1, name: "Ahmed Khan", phone: "0300-1234567", cnic: "12345-6789012-3", address: "Rawalpindi", totalRentals: 3 },
  { id: 2, name: "Sara Ali", phone: "0321-9876543", cnic: "98765-4321098-7", address: "Islamabad", totalRentals: 1 },
];

const initialRentals = [
  { id: 1, carId: 2, customerId: 1, startDate: "2025-03-01", endDate: "2025-03-05", days: 4, rate: 4000, total: 16000, paid: 16000, status: "active" },
  { id: 2, carId: 3, customerId: 2, startDate: "2025-02-20", endDate: "2025-02-23", days: 3, rate: 2500, total: 7500, paid: 5000, status: "completed" },
];

const COLORS = {
  bg: "#0a0f1e",
  card: "#111827",
  card2: "#1a2235",
  accent: "#f59e0b",
  accent2: "#3b82f6",
  green: "#10b981",
  red: "#ef4444",
  text: "#f1f5f9",
  muted: "#94a3b8",
  border: "#1e2d45",
};

const css = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:wght@300;400;500&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'DM Sans', sans-serif; background: ${COLORS.bg}; color: ${COLORS.text}; }
  ::-webkit-scrollbar { width: 4px; } ::-webkit-scrollbar-track { background: ${COLORS.bg}; } ::-webkit-scrollbar-thumb { background: ${COLORS.border}; border-radius: 4px; }
  input, select, textarea { background: ${COLORS.card2}; border: 1px solid ${COLORS.border}; color: ${COLORS.text}; padding: 10px 14px; border-radius: 8px; font-family: 'DM Sans', sans-serif; font-size: 14px; width: 100%; outline: none; transition: border 0.2s; }
  input:focus, select:focus, textarea:focus { border-color: ${COLORS.accent}; }
  input::placeholder { color: ${COLORS.muted}; }
  button { cursor: pointer; font-family: 'DM Sans', sans-serif; }
  .badge { display: inline-block; padding: 3px 10px; border-radius: 20px; font-size: 11px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; }
  .badge-available { background: rgba(16,185,129,0.15); color: ${COLORS.green}; }
  .badge-rented { background: rgba(245,158,11,0.15); color: ${COLORS.accent}; }
  .badge-maintenance { background: rgba(239,68,68,0.15); color: ${COLORS.red}; }
  .badge-active { background: rgba(59,130,246,0.15); color: ${COLORS.accent2}; }
  .badge-completed { background: rgba(16,185,129,0.15); color: ${COLORS.green}; }
  .modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.7); display: flex; align-items: center; justify-content: center; z-index: 100; padding: 20px; }
  .modal { background: ${COLORS.card}; border: 1px solid ${COLORS.border}; border-radius: 16px; padding: 28px; width: 100%; max-width: 480px; max-height: 90vh; overflow-y: auto; }
  .modal h3 { font-family: 'Syne', sans-serif; font-size: 20px; margin-bottom: 20px; color: ${COLORS.accent}; }
  .form-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
  .form-group { display: flex; flex-direction: column; gap: 6px; }
  .form-group label { font-size: 12px; color: ${COLORS.muted}; text-transform: uppercase; letter-spacing: 0.05em; }
  .form-group.full { grid-column: 1 / -1; }
  .btn { padding: 10px 20px; border-radius: 8px; font-weight: 600; font-size: 14px; border: none; transition: all 0.2s; }
  .btn-primary { background: ${COLORS.accent}; color: #000; }
  .btn-primary:hover { background: #d97706; }
  .btn-secondary { background: ${COLORS.card2}; color: ${COLORS.text}; border: 1px solid ${COLORS.border}; }
  .btn-secondary:hover { border-color: ${COLORS.accent}; }
  .btn-danger { background: rgba(239,68,68,0.15); color: ${COLORS.red}; border: 1px solid rgba(239,68,68,0.3); }
  .btn-sm { padding: 6px 12px; font-size: 12px; }
`;

function Modal({ title, onClose, children }) {
  return (
    <div className="modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <h3 style={{ margin: 0 }}>{title}</h3>
          <button onClick={onClose} style={{ background: "none", border: "none", color: COLORS.muted, fontSize: 22, lineHeight: 1 }}>×</button>
        </div>
        {children}
      </div>
    </div>
  );
}

function StatCard({ label, value, sub, color = COLORS.accent, icon }) {
  return (
    <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "20px 24px", flex: 1, minWidth: 160 }}>
      <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: 28, fontFamily: "Syne, sans-serif", fontWeight: 800, color }}>{value}</div>
      <div style={{ fontSize: 13, color: COLORS.muted, marginTop: 2 }}>{label}</div>
      {sub && <div style={{ fontSize: 12, color: COLORS.green, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

export default function RentACarApp() {
  const [tab, setTab] = useState("fleet");
  const [cars, setCars] = useState(initialCars);
  const [customers, setCustomers] = useState(initialCustomers);
  const [rentals, setRentals] = useState(initialRentals);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({});

  const totalRevenue = rentals.reduce((s, r) => s + r.paid, 0);
  const outstanding = rentals.reduce((s, r) => s + (r.total - r.paid), 0);
  const availableCars = cars.filter(c => c.status === "available").length;
  const activeRentals = rentals.filter(r => r.status === "active").length;

  const openModal = (type, data = {}) => { setModal(type); setForm(data); };
  const closeModal = () => { setModal(null); setForm({}); };
  const handleForm = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const saveCar = () => {
    if (!form.name || !form.plate) return;
    if (form.id) {
      setCars(cs => cs.map(c => c.id === form.id ? { ...c, ...form, rate: Number(form.rate) } : c));
    } else {
      setCars(cs => [...cs, { ...form, id: Date.now(), rate: Number(form.rate), status: "available", image: "🚗" }]);
    }
    closeModal();
  };

  const saveCustomer = () => {
    if (!form.name || !form.phone) return;
    if (form.id) {
      setCustomers(cs => cs.map(c => c.id === form.id ? { ...c, ...form } : c));
    } else {
      setCustomers(cs => [...cs, { ...form, id: Date.now(), totalRentals: 0 }]);
    }
    closeModal();
  };

  const saveRental = () => {
    if (!form.carId || !form.customerId || !form.startDate || !form.endDate) return;
    const car = cars.find(c => c.id === Number(form.carId));
    const days = Math.max(1, Math.round((new Date(form.endDate) - new Date(form.startDate)) / 86400000));
    const total = days * car.rate;
    const newRental = { ...form, id: Date.now(), carId: Number(form.carId), customerId: Number(form.customerId), days, rate: car.rate, total, paid: Number(form.paid) || 0, status: "active" };
    setRentals(rs => [...rs, newRental]);
    setCars(cs => cs.map(c => c.id === Number(form.carId) ? { ...c, status: "rented" } : c));
    setCustomers(cs => cs.map(c => c.id === Number(form.customerId) ? { ...c, totalRentals: c.totalRentals + 1 } : c));
    closeModal();
  };

  const returnCar = (rental) => {
    setRentals(rs => rs.map(r => r.id === rental.id ? { ...r, status: "completed" } : r));
    setCars(cs => cs.map(c => c.id === rental.carId ? { ...c, status: "available" } : c));
  };

  const addPayment = () => {
    const amount = Number(form.amount);
    if (!amount || !form.rentalId) return;
    setRentals(rs => rs.map(r => r.id === Number(form.rentalId) ? { ...r, paid: Math.min(r.total, r.paid + amount) } : r));
    closeModal();
  };

  const deleteCar = id => setCars(cs => cs.filter(c => c.id !== id));
  const deleteCustomer = id => setCustomers(cs => cs.filter(c => c.id !== id));

  const tabs = [
    { id: "fleet", label: "Fleet", icon: "🚗" },
    { id: "customers", label: "Customers", icon: "👥" },
    { id: "rentals", label: "Rentals", icon: "📋" },
    { id: "payments", label: "Payments", icon: "💰" },
  ];

  const sidebarW = 200;

  return (
    <>
      <style>{css}</style>
      <div style={{ display: "flex", minHeight: "100vh", background: COLORS.bg }}>
        {/* Sidebar */}
        <div style={{ width: sidebarW, background: COLORS.card, borderRight: `1px solid ${COLORS.border}`, display: "flex", flexDirection: "column", padding: "24px 0", flexShrink: 0 }}>
          <div style={{ padding: "0 20px 28px" }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>🚘</div>
            <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 16, color: COLORS.accent }}>DriveEase</div>
            <div style={{ fontSize: 11, color: COLORS.muted }}>Car Rental Manager</div>
          </div>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              display: "flex", alignItems: "center", gap: 10, padding: "12px 20px",
              background: tab === t.id ? `rgba(245,158,11,0.1)` : "none",
              border: "none", borderLeft: tab === t.id ? `3px solid ${COLORS.accent}` : "3px solid transparent",
              color: tab === t.id ? COLORS.accent : COLORS.muted, fontWeight: tab === t.id ? 600 : 400,
              fontSize: 14, textAlign: "left", transition: "all 0.2s", cursor: "pointer",
            }}>
              <span>{t.icon}</span> {t.label}
            </button>
          ))}
          <div style={{ marginTop: "auto", padding: "20px", borderTop: `1px solid ${COLORS.border}` }}>
            <div style={{ fontSize: 11, color: COLORS.muted, marginBottom: 6 }}>Quick Stats</div>
            <div style={{ fontSize: 13, color: COLORS.green }}>✅ {availableCars} Cars Available</div>
            <div style={{ fontSize: 13, color: COLORS.accent, marginTop: 4 }}>🔑 {activeRentals} Active Rentals</div>
          </div>
        </div>

        {/* Main */}
        <div style={{ flex: 1, padding: "28px 32px", overflow: "auto" }}>
          {/* Stats row */}
          <div style={{ display: "flex", gap: 16, marginBottom: 28, flexWrap: "wrap" }}>
            <StatCard label="Total Revenue" value={`₨${totalRevenue.toLocaleString()}`} icon="💵" color={COLORS.green} />
            <StatCard label="Outstanding" value={`₨${outstanding.toLocaleString()}`} icon="⏳" color={COLORS.red} />
            <StatCard label="Fleet Size" value={cars.length} icon="🚗" color={COLORS.accent2} />
            <StatCard label="Customers" value={customers.length} icon="👥" color={COLORS.accent} />
          </div>

          {/* Fleet Tab */}
          {tab === "fleet" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22 }}>Fleet Management</h2>
                <button className="btn btn-primary" onClick={() => openModal("car")}>+ Add Car</button>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 16 }}>
                {cars.map(car => (
                  <div key={car.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 20 }}>
                    <div style={{ fontSize: 40, marginBottom: 10 }}>{car.image}</div>
                    <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{car.name}</div>
                    <div style={{ color: COLORS.muted, fontSize: 13, marginBottom: 10 }}>{car.plate} • {car.year} • {car.color}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                      <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, color: COLORS.accent, fontSize: 18 }}>₨{car.rate.toLocaleString()}<span style={{ fontSize: 11, fontFamily: "DM Sans", color: COLORS.muted, fontWeight: 400 }}>/day</span></div>
                      <span className={`badge badge-${car.status}`}>{car.status}</span>
                    </div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => openModal("car", { ...car })}>Edit</button>
                      <select className="btn btn-secondary btn-sm" value={car.status} onChange={e => setCars(cs => cs.map(c => c.id === car.id ? { ...c, status: e.target.value } : c))} style={{ padding: "6px 10px", fontSize: 12 }}>
                        <option value="available">Available</option>
                        <option value="rented">Rented</option>
                        <option value="maintenance">Maintenance</option>
                      </select>
                      <button className="btn btn-danger btn-sm" onClick={() => deleteCar(car.id)}>🗑</button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Customers Tab */}
          {tab === "customers" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22 }}>Customers</h2>
                <button className="btn btn-primary" onClick={() => openModal("customer")}>+ Add Customer</button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {customers.map(c => (
                  <div key={c.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "18px 22px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                    <div style={{ display: "flex", gap: 16, alignItems: "center" }}>
                      <div style={{ width: 44, height: 44, background: `rgba(245,158,11,0.15)`, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>👤</div>
                      <div>
                        <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: 15 }}>{c.name}</div>
                        <div style={{ color: COLORS.muted, fontSize: 13 }}>{c.phone} • {c.cnic}</div>
                        <div style={{ color: COLORS.muted, fontSize: 12 }}>{c.address}</div>
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ color: COLORS.accent, fontFamily: "Syne, sans-serif", fontWeight: 700 }}>{c.totalRentals} Rentals</div>
                      <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => openModal("customer", { ...c })}>Edit</button>
                        <button className="btn btn-danger btn-sm" onClick={() => deleteCustomer(c.id)}>🗑</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Rentals Tab */}
          {tab === "rentals" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22 }}>Rentals</h2>
                <button className="btn btn-primary" onClick={() => openModal("rental")}>+ New Rental</button>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {rentals.map(r => {
                  const car = cars.find(c => c.id === r.carId);
                  const cust = customers.find(c => c.id === r.customerId);
                  const unpaid = r.total - r.paid;
                  return (
                    <div key={r.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "18px 22px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
                        <div>
                          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                            <span style={{ fontSize: 22 }}>{car?.image || "🚗"}</span>
                            <div>
                              <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}>{car?.name || "Unknown"}</div>
                              <div style={{ color: COLORS.muted, fontSize: 12 }}>{car?.plate}</div>
                            </div>
                            <span className={`badge badge-${r.status}`}>{r.status}</span>
                          </div>
                          <div style={{ color: COLORS.muted, fontSize: 13 }}>👤 {cust?.name || "Unknown"} • 📅 {r.startDate} → {r.endDate} ({r.days} days)</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 18, color: COLORS.accent }}>₨{r.total.toLocaleString()}</div>
                          <div style={{ fontSize: 12, color: unpaid > 0 ? COLORS.red : COLORS.green }}>
                            {unpaid > 0 ? `₨${unpaid.toLocaleString()} unpaid` : "✅ Fully Paid"}
                          </div>
                          <div style={{ display: "flex", gap: 8, marginTop: 8, justifyContent: "flex-end" }}>
                            {r.status === "active" && <button className="btn btn-secondary btn-sm" onClick={() => returnCar(r)}>Return Car</button>}
                            {unpaid > 0 && <button className="btn btn-primary btn-sm" onClick={() => openModal("payment", { rentalId: r.id })}>Add Payment</button>}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Payments Tab */}
          {tab === "payments" && (
            <div>
              <h2 style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 22, marginBottom: 20 }}>Payment Tracking</h2>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 24 }}>
                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 22 }}>
                  <div style={{ color: COLORS.muted, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Total Collected</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 28, color: COLORS.green }}>₨{totalRevenue.toLocaleString()}</div>
                </div>
                <div style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 22 }}>
                  <div style={{ color: COLORS.muted, fontSize: 12, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Outstanding Balance</div>
                  <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 800, fontSize: 28, color: COLORS.red }}>₨{outstanding.toLocaleString()}</div>
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {rentals.map(r => {
                  const car = cars.find(c => c.id === r.carId);
                  const cust = customers.find(c => c.id === r.customerId);
                  const pct = Math.round((r.paid / r.total) * 100);
                  return (
                    <div key={r.id} style={{ background: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: "18px 22px" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, flexWrap: "wrap", gap: 8 }}>
                        <div>
                          <div style={{ fontFamily: "Syne, sans-serif", fontWeight: 700 }}>{cust?.name} — {car?.name}</div>
                          <div style={{ color: COLORS.muted, fontSize: 12 }}>{r.startDate} to {r.endDate} • {r.days} days</div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <span style={{ color: COLORS.accent, fontWeight: 700 }}>₨{r.paid.toLocaleString()}</span>
                          <span style={{ color: COLORS.muted }}> / ₨{r.total.toLocaleString()}</span>
                        </div>
                      </div>
                      <div style={{ background: COLORS.card2, borderRadius: 6, height: 8, overflow: "hidden" }}>
                        <div style={{ width: `${pct}%`, height: "100%", background: pct === 100 ? COLORS.green : COLORS.accent, borderRadius: 6, transition: "width 0.4s" }} />
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                        <span style={{ fontSize: 12, color: COLORS.muted }}>{pct}% paid</span>
                        {r.paid < r.total && (
                          <button className="btn btn-primary btn-sm" onClick={() => openModal("payment", { rentalId: r.id })}>+ Payment</button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add Car Modal */}
      {modal === "car" && (
        <Modal title={form.id ? "Edit Car" : "Add New Car"} onClose={closeModal}>
          <div className="form-grid">
            <div className="form-group full"><label>Car Name</label><input name="name" value={form.name || ""} onChange={handleForm} placeholder="e.g. Toyota Corolla" /></div>
            <div className="form-group"><label>Number Plate</label><input name="plate" value={form.plate || ""} onChange={handleForm} placeholder="ABC-123" /></div>
            <div className="form-group"><label>Year</label><input name="year" value={form.year || ""} onChange={handleForm} placeholder="2022" /></div>
            <div className="form-group"><label>Color</label><input name="color" value={form.color || ""} onChange={handleForm} placeholder="White" /></div>
            <div className="form-group"><label>Daily Rate (₨)</label><input name="rate" type="number" value={form.rate || ""} onChange={handleForm} placeholder="3500" /></div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
            <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button className="btn btn-primary" onClick={saveCar}>{form.id ? "Update" : "Add Car"}</button>
          </div>
        </Modal>
      )}

      {/* Add Customer Modal */}
      {modal === "customer" && (
        <Modal title={form.id ? "Edit Customer" : "Add Customer"} onClose={closeModal}>
          <div className="form-grid">
            <div className="form-group full"><label>Full Name</label><input name="name" value={form.name || ""} onChange={handleForm} placeholder="Ahmed Khan" /></div>
            <div className="form-group"><label>Phone</label><input name="phone" value={form.phone || ""} onChange={handleForm} placeholder="0300-1234567" /></div>
            <div className="form-group"><label>CNIC</label><input name="cnic" value={form.cnic || ""} onChange={handleForm} placeholder="12345-6789012-3" /></div>
            <div className="form-group full"><label>Address</label><input name="address" value={form.address || ""} onChange={handleForm} placeholder="Rawalpindi" /></div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
            <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button className="btn btn-primary" onClick={saveCustomer}>{form.id ? "Update" : "Add Customer"}</button>
          </div>
        </Modal>
      )}

      {/* New Rental Modal */}
      {modal === "rental" && (
        <Modal title="New Rental" onClose={closeModal}>
          <div className="form-grid">
            <div className="form-group full">
              <label>Select Car</label>
              <select name="carId" value={form.carId || ""} onChange={handleForm}>
                <option value="">-- Choose Car --</option>
                {cars.filter(c => c.status === "available").map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.plate}) — ₨{c.rate}/day</option>
                ))}
              </select>
            </div>
            <div className="form-group full">
              <label>Select Customer</label>
              <select name="customerId" value={form.customerId || ""} onChange={handleForm}>
                <option value="">-- Choose Customer --</option>
                {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.phone})</option>)}
              </select>
            </div>
            <div className="form-group"><label>Start Date</label><input name="startDate" type="date" value={form.startDate || ""} onChange={handleForm} /></div>
            <div className="form-group"><label>End Date</label><input name="endDate" type="date" value={form.endDate || ""} onChange={handleForm} /></div>
            <div className="form-group full"><label>Initial Payment (₨)</label><input name="paid" type="number" value={form.paid || ""} onChange={handleForm} placeholder="0" /></div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
            <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button className="btn btn-primary" onClick={saveRental}>Create Rental</button>
          </div>
        </Modal>
      )}

      {/* Add Payment Modal */}
      {modal === "payment" && (
        <Modal title="Record Payment" onClose={closeModal}>
          <div className="form-grid">
            <div className="form-group full">
              <label>Rental</label>
              <select name="rentalId" value={form.rentalId || ""} onChange={handleForm}>
                <option value="">-- Choose Rental --</option>
                {rentals.filter(r => r.paid < r.total).map(r => {
                  const car = cars.find(c => c.id === r.carId);
                  const cust = customers.find(c => c.id === r.customerId);
                  return <option key={r.id} value={r.id}>{cust?.name} — {car?.name} (₨{(r.total - r.paid).toLocaleString()} due)</option>;
                })}
              </select>
            </div>
            <div className="form-group full"><label>Amount (₨)</label><input name="amount" type="number" value={form.amount || ""} onChange={handleForm} placeholder="Enter amount" /></div>
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 20, justifyContent: "flex-end" }}>
            <button className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button className="btn btn-primary" onClick={addPayment}>Record Payment</button>
          </div>
        </Modal>
      )}
    </>
  );
}
