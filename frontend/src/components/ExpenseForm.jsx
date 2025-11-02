import { useState } from "react";
import API from "../api";

export default function ExpenseForm({ onAdd }) {
  const [form, setForm] = useState({ title: "", amount: "", category: "" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post("/expenses", {
        ...form,
        amount: parseFloat(form.amount),
      });
      onAdd(data); // notify parent
      setForm({ title: "", amount: "", category: "" });
    } catch (err) {
      alert(err.response?.data?.message || "Error adding expense");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
      <input
        type="text"
        placeholder="Title"
        value={form.title}
        onChange={(e) => setForm({ ...form, title: e.target.value })}
        className="p-2 border rounded flex-1"
        required
      />
      <input
        type="number"
        placeholder="Amount"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
        className="p-2 border rounded w-24"
        required
      />
      <input
        type="text"
        placeholder="Category"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        className="p-2 border rounded w-32"
        required
      />
      <button
        type="submit"
        className="bg-green-500 text-white px-4 rounded hover:bg-green-600"
      >
        Add
      </button>
    </form>
  );
}
