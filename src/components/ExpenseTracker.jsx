import { useState } from "react";
import {
  PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { Pencil, Trash2, Download } from "lucide-react";

const COLORS = ["#6366f1", "#22c55e", "#f59e0b", "#ef4444", "#a855f7"];

const ExpenseTracker = () => {
  const [expenses, setExpenses] = useState([]);
  const [form, setForm] = useState({
    amount: "",
    category: "Food",
    note: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // 🔥 ADD / UPDATE
  const handleAdd = () => {
    if (!form.amount) return;

    if (editingId) {
      setExpenses((prev) =>
        prev.map((exp) =>
          exp.id === editingId ? { ...exp, ...form, amount: Number(form.amount) } : exp
        )
      );
      setEditingId(null);
    } else {
      const newExpense = {
        id: Date.now(),
        amount: Number(form.amount),
        category: form.category,
        note: form.note,
      };
      setExpenses([newExpense, ...expenses]);
    }

    setForm({ amount: "", category: "Food", note: "" });
  };

  // ✏️ EDIT
  const handleEdit = (exp) => {
    setForm(exp);
    setEditingId(exp.id);
  };

  // 🗑 DELETE
  const handleDelete = (id) => {
    setExpenses(expenses.filter((exp) => exp.id !== id));
  };

  // 🔍 FILTER
  const filteredExpenses = expenses.filter((exp) =>
    exp.note.toLowerCase().includes(search.toLowerCase())
  );

  // 📊 PIE DATA
  const categoryData = Object.values(
    filteredExpenses.reduce((acc, curr) => {
      if (!acc[curr.category]) {
        acc[curr.category] = { name: curr.category, value: 0 };
      }
      acc[curr.category].value += curr.amount;
      return acc;
    }, {})
  );

  // 📁 EXPORT CSV
  const exportCSV = () => {
    const headers = ["Amount", "Category", "Note"];
    const rows = expenses.map(e => [e.amount, e.category, e.note]);

    let csvContent =
      "data:text/csv;charset=utf-8," +
      [headers, ...rows].map(e => e.join(",")).join("\n");

    const link = document.createElement("a");
    link.href = encodeURI(csvContent);
    link.download = "expenses.csv";
    link.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100 py-3">
      <div className="max-w-3xl mx-auto px-4 space-y-6">

        {/* HEADER */}
        <h2 className="text-2xl font-bold text-center text-indigo-600">
          Expense Tracker
        </h2>

        {/* FORM */}
        <div className="bg-white/80 backdrop-blur p-4 rounded-2xl shadow border flex flex-col md:flex-row gap-3">

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={form.amount}
            onChange={handleChange}
            className="border p-2 rounded-lg w-full"
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="border p-2 rounded-lg"
          >
            <option>Food</option>
            <option>Travel</option>
            <option>Shopping</option>
            <option>Bills</option>
            <option>Other</option>
          </select>

          <input
            type="text"
            name="note"
            placeholder="Note (optional)"
            value={form.note}
            onChange={handleChange}
            className="border p-2 rounded-lg w-full"
          />

          <button
            onClick={handleAdd}
            className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 rounded-lg"
          >
            {editingId ? "Update" : "Add"}
          </button>
        </div>

        {/* SEARCH + EXPORT */}
        <div className="flex justify-between items-center gap-3">

          <input
            type="text"
            placeholder="Search notes..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border p-2 rounded-lg w-full"
          />

          <button
            onClick={exportCSV}
            className="flex items-center gap-2 bg-green-500 text-white px-3 py-2 rounded-lg"
          >
            <Download size={16} />
            Export
          </button>
        </div>

        {/* LIST */}
        <div className="space-y-2">
          {filteredExpenses.length === 0 ? (
            <p className="text-center text-gray-400">
              No expenses yet
            </p>
          ) : (
            filteredExpenses.map((exp) => (
              <div
                key={exp.id}
                className="flex justify-between items-center bg-white p-3 rounded-xl shadow-sm"
              >
                <div>
                  <p className="text-sm font-medium">
                    {exp.note || "No note"}
                  </p>
                  <p className="text-xs text-gray-400">
                    {exp.category}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <p className="font-semibold text-indigo-600">
                    ₹{exp.amount}
                  </p>

                  <Pencil
                    size={16}
                    className="cursor-pointer text-yellow-500"
                    onClick={() => handleEdit(exp)}
                  />

                  <Trash2
                    size={16}
                    className="cursor-pointer text-red-500"
                    onClick={() => handleDelete(exp.id)}
                  />
                </div>
              </div>
            ))
          )}
        </div>

        {/* CHART */}
        {categoryData.length > 0 && (
          <div className="bg-white p-4 rounded-2xl shadow">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={categoryData} dataKey="value" outerRadius={90}>
                  {categoryData.map((entry, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}

      </div>
    </div>
  );
};

export default ExpenseTracker;