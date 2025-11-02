import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [expenses, setExpenses] = useState([]);
  const navigate = useNavigate();

  const fetchExpenses = async () => {
    try {
      const { data } = await API.get("/expenses");
      setExpenses(data);
    } catch (err) {
      alert("Error fetching expenses: " + err.message);
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const handleAdd = (exp) => setExpenses([...expenses, exp]);
  const handleDelete = (id) =>
    setExpenses(expenses.filter((e) => e._id !== id));

  const handleLogout = () => {
    localStorage.removeItem("user"); // token stored as 'user' in localStorage
    navigate("/login");
  };

  // Pie chart data
  const chartData = [];
  const categoryMap = {};
  expenses.forEach((e) => {
    if (categoryMap[e.category]) categoryMap[e.category] += e.amount;
    else categoryMap[e.category] = e.amount;
  });
  for (let key in categoryMap) {
    chartData.push({ name: key, value: categoryMap[key] });
  }

  const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#A020F0"];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-primary">Expense Tracker</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-gray-500">Total Expenses</h2>
          <p className="text-2xl font-bold text-red-500">
            ₹{expenses.reduce((a, b) => a + b.amount, 0)}
          </p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-gray-500">Total Categories</h2>
          <p className="text-2xl font-bold text-primary">
            {new Set(expenses.map((e) => e.category)).size}
          </p>
        </div>
        <div className="bg-white p-4 rounded shadow text-center">
          <h2 className="text-gray-500">Total Entries</h2>
          <p className="text-2xl font-bold text-accent">{expenses.length}</p>
        </div>
      </div>

      {/* Expense Form & List */}
      <ExpenseForm onAdd={handleAdd} />
      <ExpenseList expenses={expenses} onDelete={handleDelete} />

      {/* Pie Chart */}
      {expenses.length > 0 && (
        <div className="mt-6 bg-white p-6 rounded shadow">
          <h2 className="text-xl font-bold mb-4 text-primary">
            Expenses by Category
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={chartData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                label
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
