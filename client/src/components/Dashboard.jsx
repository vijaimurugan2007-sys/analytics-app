import Sidebar from "./Sidebar";
import { useEffect, useState } from "react";
import axios from "axios";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/analytics")
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  }, []);

  if (!data) return <h2>Loading...</h2>;

  const chartData = {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
    datasets: [
      {
        label: "Monthly Sales",
        data: data.monthlySales,
      },
    ],
  };

  return (

  <div className="dashboard">
    <Sidebar/>
      

    <div className="main">
      <h1>Analytics Dashboard</h1>

      <div className="cards">
        <div className="card">
          <h3>Total Users</h3>
          <h2>{data.totalUsers}</h2>
        </div>

        <div className="card">
          <h3>Total Revenue</h3>
          <h2>₹{data.totalRevenue}</h2>
        </div>

        <div className="card">
          <h3>Total Sales</h3>
          <h2>{data.totalSales}</h2>
        </div>
      </div>

      <div className="chart">
        <Bar data={chartData} />
      </div>
      

      <h2>Recent Transactions</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Amount</th>
          </tr>
        </thead>
        <tbody>
          {data.recentTransactions.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.customer}</td>
              <td>₹{item.amount}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);
}

export default Dashboard;
