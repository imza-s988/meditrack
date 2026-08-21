import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchAppointments,
  addAppointment,
  cancelAppointment,
} from "./appointmentsSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const { items, loading, error } = useSelector((s) => s.appointments);
  const user = useSelector((s) => s.auth.user);
  const [form, setForm] = useState({ doctor: "", reason: "", scheduledFor: "" });

  useEffect(() => {
    dispatch(fetchAppointments());
  }, [dispatch]);

  const onChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // TASK 6.7 - Dispatch addAppointment and reset form on success
  const onSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(addAppointment(form));

    if (addAppointment.fulfilled.match(result)) {
      setForm({ doctor: "", reason: "", scheduledFor: "" });
    }
  };

  // TASK 6.8 - Cancel handler function
  const handleCancel = (id) => {
    dispatch(cancelAppointment(id));
  };

  return (
    <div className="page">
      <h2>Welcome back, {user?.name}</h2>
      <p className="muted">Your upcoming appointment requests.</p>

      <div className="card">
        <h3>Book a new appointment</h3>
        <form onSubmit={onSubmit}>
          <label>Doctor</label>
          <input name="doctor" value={form.doctor} onChange={onChange} required />
          <label>Reason</label>
          <input name="reason" value={form.reason} onChange={onChange} required />
          <label>Date and time</label>
          <input
            name="scheduledFor"
            type="datetime-local"
            value={form.scheduledFor}
            onChange={onChange}
            required
          />
          <button type="submit">Request appointment</button>
        </form>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p className="error">{error}</p>}

      <table className="table">
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Reason</th>
            <th>When</th>
            <th>Status</th>
            <th />
          </tr>
        </thead>
        <tbody>
          {/* filter(Boolean) aur optional chaining se app crash nahi hogi */}
          {items &&
            items
              .filter(Boolean)
              .map((a) => (
                <tr key={a._id || Math.random()}>
                  <td>{a.doctor}</td>
                  <td>{a.reason}</td>
                  <td>
                    {a.scheduledFor
                      ? new Date(a.scheduledFor).toLocaleString()
                      : "N/A"}
                  </td>
                  <td>
                    <span className={`badge ${a.status}`}>{a.status}</span>
                  </td>
                  <td>
                    {a.status !== "cancelled" && (
                      <button
                        className="btn-danger"
                        onClick={() => handleCancel(a._id)}
                      >
                        Cancel
                      </button>
                    )}
                  </td>
                </tr>
              ))}
        </tbody>
      </table>
    </div>
  );
}