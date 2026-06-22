import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";
import {
  ArrowUpRight,
  BadgeDollarSign,
  Bell,
  Clock3,
  House,
  LogOut,
  Package,
  Plus,
  Settings,
  ShoppingCart,
  Sparkles,
  TrendingUp,
  TriangleAlert,
  Users,
} from "lucide-react";
import logo from "../../assets/logo.png";
import me from "../../assets/me.jpg";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Tooltip,
  Legend,
);

const API_URL = "http://127.0.0.1:8000/api/get-all-products";

const navItems = [
  { label: "Dashboard", icon: House, active: true, to: "/home" },
  { label: "Manage Products", icon: Package, active: false, to: "/manage" },
  { label: "Orders", icon: ShoppingCart, active: false, to: "#" },
  { label: "Customers", icon: Users, active: false, to: "#" },
  { label: "Settings", icon: Settings, active: false, to: "#" },
];

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;

    axios
      .get(API_URL)
      .then((res) => {
        if (!mounted) return;
        setProducts(Array.isArray(res.data) ? res.data : []);
      })
      .catch((err) => {
        console.error("Error fetching products:", err);
        if (mounted) setError("Unable to load products right now.");
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const totalProducts = products.length;
  const lowStockProducts = products.filter(
    (product) => Number(product.stock || 0) < 10,
  );
  const totalStock = products.reduce(
    (sum, product) => sum + Number(product.stock || 0),
    0,
  );
  const averageStock = totalProducts
    ? Math.round(totalStock / totalProducts)
    : 0;
  const highestSellPrice =
    totalProducts > 0
      ? Math.max(...products.map((product) => Number(product.sellPrice || 0)))
      : 0;
  const chartProducts = [...products]
    .sort((a, b) => Number(b.stock || 0) - Number(a.stock || 0))
    .slice(0, 6);
  const healthyStock = totalProducts - lowStockProducts.length;
  const stockChartLabels = chartProducts.map(
    (product) => product.tittle || `Product ${product.id}`,
  );
  const stockChartData = {
    labels: stockChartLabels,
    datasets: [
      {
        label: "Stock",
        data: chartProducts.map((product) => Number(product.stock || 0)),
        backgroundColor: "rgba(249, 115, 22, 0.82)",
        borderRadius: 14,
        maxBarThickness: 34,
      },
      {
        label: "Sell Price",
        data: chartProducts.map((product) => Number(product.sellPrice || 0)),
        backgroundColor: "rgba(37, 99, 235, 0.78)",
        borderRadius: 14,
        maxBarThickness: 34,
      },
    ],
  };
  const stockHealthData = {
    labels: ["Healthy stock", "Low stock"],
    datasets: [
      {
        data: [healthyStock, lowStockProducts.length],
        backgroundColor: [
          "rgba(16, 185, 129, 0.88)",
          "rgba(244, 63, 94, 0.88)",
        ],
        borderWidth: 0,
        hoverOffset: 6,
      },
    ],
  };

  const kpis = [
    {
      label: "Total Products",
      value: totalProducts,
      icon: Package,
      tone: "from-orange-400 to-orange-500",
    },
    {
      label: "Low Stock Alerts",
      value: lowStockProducts.length,
      icon: TriangleAlert,
      tone: "from-rose-400 to-rose-500",
    },
    {
      label: "Average Stock",
      value: averageStock,
      icon: TrendingUp,
      tone: "from-emerald-400 to-emerald-500",
    },
    {
      label: "Highest Price",
      value: formatCurrency(highestSellPrice),
      icon: BadgeDollarSign,
      tone: "from-sky-400 to-cyan-500",
    },
  ];

  return (
    <section className="poppins min-h-screen bg-[#f6f3ef]">
      <aside className="fixed left-0 top-0 flex h-screen w-[280px] flex-col overflow-hidden border-r border-orange-200 bg-gradient-to-b from-orange-400 to-orange-500 text-white shadow-[0_20px_50px_rgba(249,115,22,0.22)]">
        <div className="border-b border-white/15 px-5 py-6">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-[22px] border border-white/30 bg-white/15 shadow-sm">
              <img
                className="h-full w-full object-cover"
                src={logo}
                alt="Sabay Nham"
              />
            </div>
            <div className="min-w-0">
              <p className="truncate text-2xl font-semibold leading-tight">
                Sabay Nham
              </p>
              <p className="text-sm text-orange-50/90">Admin Panel</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 space-y-2 px-4 py-5">
          {navItems.map((item) => (
            <Link
              to={item.to}
              aria-disabled={item.to === "#"}
              onClick={(event) => {
                if (item.to === "#") event.preventDefault();
              }}
              key={item.label}
              className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-left text-[15px] font-medium transition ${
                item.active
                  ? "bg-white text-orange-500 shadow-lg shadow-orange-950/10"
                  : item.to === "#"
                    ? "cursor-not-allowed text-white/50"
                    : "text-white/90 hover:bg-white/10 hover:text-white"
              }`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                  item.active
                    ? "bg-orange-50 text-orange-500"
                    : "bg-white/10 text-white"
                }`}
              >
                <item.icon className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="truncate">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="border-t border-white/15 px-4 py-5">
          <div className="rounded-[24px] border border-white/15 bg-white/10 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-orange-500">
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium">Sign out</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <main className="ml-[280px] min-h-screen px-6 py-6">
        <section className="">
          

          <header className="rounded-[28px] border border-slate-200 bg-white/85 px-6 py-5 shadow-[0_14px_40px_rgba(15,23,42,0.06)] backdrop-blur">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <h3 className="text-3xl font-semibold tracking-tight text-slate-950">
                  Manage Products
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Add new items, update existing products, or remove old stock
                  in one clean dashboard view.
                </p>
              </div>

              <div className="flex items-center gap-4 rounded-2xl border border-orange-100 px-4 py-3">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white bg-white shadow-sm">
                  <img
                    className="h-full w-full object-cover"
                    src={me}
                    alt="Sabay Nham"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-semibold text-slate-950">
                    Vorng Sovannreach
                  </p>
                  <p className="text-sm text-slate-500">Sabay Nham Admin</p>
                </div>
              </div>
            </div>
          </header>
        </section>

        <section className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {kpis.map((item) => (
            <div
              key={item.label}
              className="relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)]"
            >
              <div
                className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${item.tone}`}
              />
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-sm text-slate-500">{item.label}</p>
                  <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">
                    {loading ? "..." : item.value}
                  </p>
                </div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${item.tone} text-white shadow-lg`}
                >
                  <item.icon className="h-5 w-5" />
                </div>
              </div>
            </div>
          ))}
        </section>

        <section className="mt-6 ">
          <div className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)]">
            <div className="">
              <div>
                <h2 className="text-xl font-semibold text-slate-950">
                  Product Insights
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  A chart-based snapshot of stock and pricing across your
                  catalog.
                </p>
              </div>
              <Link
                to="/manage"
                className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-orange-200 hover:text-orange-500"
              >
                Go to manage
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="mt-5 grid gap-5 lg:grid-cols-2">
              <div className="rounded-[24px] border border-slate-200 bg-white p-4">
                {loading ? (
                  <div className="h-[320px] animate-pulse rounded-[22px] bg-slate-100" />
                ) : error ? (
                  <div className="flex h-[320px] items-center justify-center rounded-[22px] bg-rose-50 px-6 text-center text-sm text-rose-600">
                    {error}
                  </div>
                ) : chartProducts.length === 0 ? (
                  <div className="flex h-[320px] items-center justify-center rounded-[22px] bg-slate-50 px-6 text-center text-sm text-slate-500">
                    No products found.
                  </div>
                ) : (
                  <div className="h-[320px]">
                    <Bar
                      data={stockChartData}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        plugins: {
                          legend: {
                            position: "top",
                          },
                        },
                        scales: {
                          x: {
                            grid: { display: false },
                            ticks: {
                              color: "#64748b",
                            },
                          },
                          y: {
                            beginAtZero: true,
                            ticks: {
                              color: "#64748b",
                            },
                          },
                        },
                      }}
                    />
                  </div>
                )}
              </div>

              <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm font-semibold text-slate-950">
                      Stock health
                    </h3>
                    <p className="text-xs text-slate-500">
                      Healthy versus low-stock items.
                    </p>
                  </div>
                  <div className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-600">
                    {totalProducts} total
                  </div>
                </div>

                {loading ? (
                  <div className="h-[240px] animate-pulse rounded-[22px] bg-slate-200/70" />
                ) : error ? (
                  <div className="flex h-[240px] items-center justify-center rounded-[22px] bg-rose-50 px-6 text-center text-sm text-rose-600">
                    {error}
                  </div>
                ) : (
                  <div className="h-[240px]">
                    <Doughnut
                      data={stockHealthData}
                      options={{
                        responsive: true,
                        maintainAspectRatio: false,
                        cutout: "68%",
                        plugins: {
                          legend: {
                            position: "bottom",
                          },
                        },
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
    </section>
  );
};

export default Dashboard;
