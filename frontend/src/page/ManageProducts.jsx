import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  House,
  LogOut,
  Package,
  PencilLine,
  Plus,
  Search,
  Settings,
  ShoppingCart,
  Trash2,
  Users,
  X,
} from "lucide-react";
import logo from "../assets/logo.png";
import me from "../assets/me.jpg";

const API_URL = "http://127.0.0.1:8000/api/get-all-products";
const ADD_URL = "http://127.0.0.1:8000/api/add-products";
const UPDATE_URL = "http://127.0.0.1:8000/api/updated-product";
const DELETE_URL = "http://127.0.0.1:8000/api/deleted-product";

const navItems = [
  { label: "Dashboard", icon: House, active: false, to: "/home" },
  { label: "Manage Products", icon: Package, active: true, to: "/manage" },
  { label: "Orders", icon: ShoppingCart, active: false, to: "#" },
  { label: "Customers", icon: Users, active: false, to: "#" },
  { label: "Settings", icon: Settings, active: false, to: "#" },
];

const initialForm = {
  tittle: "",
  description: "",
  costPrice: "",
  sellPrice: "",
  image: "",
  stock: "",
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [form, setForm] = useState(initialForm);
  const [formError, setFormError] = useState("");

  const fetchProducts = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await axios.get(API_URL);
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Unable to load products right now.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;

    const loadProducts = async () => {
      setLoading(true);
      setError("");

      try {
        const res = await axios.get(API_URL);
        if (!mounted) return;
        setProducts(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error("Error fetching products:", err);
        if (mounted) setError("Unable to load products right now.");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    loadProducts();

    return () => {
      mounted = false;
    };
  }, []);

  const openAddModal = () => {
    setEditingProduct(null);
    setForm(initialForm);
    setFormError("");
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setForm({
      tittle: product.tittle || "",
      description: product.description || "",
      costPrice: product.costPrice ?? "",
      sellPrice: product.sellPrice ?? "",
      image: product.image || "",
      stock: product.stock ?? "",
    });
    setFormError("");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    if (saving) return;
    setIsModalOpen(false);
    setEditingProduct(null);
    setForm(initialForm);
    setFormError("");
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setFormError("");

    const payload = {
      tittle: form.tittle.trim(),
      description: form.description.trim(),
      costPrice: form.costPrice,
      sellPrice: form.sellPrice,
      image: form.image.trim(),
      stock: form.stock,
    };

    try {
      if (editingProduct) {
        await axios.put(`${UPDATE_URL}/${editingProduct.id}`, payload);
      } else {
        await axios.post(ADD_URL, payload);
      }

      await fetchProducts();
      closeModal();
    } catch (err) {
      console.error("Error saving product:", err);
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.errors?.tittle?.[0] ||
        "Unable to save product right now.";
      setFormError(message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (product) => {
    const confirmed = window.confirm(
      `Delete "${product.tittle || "this product"}"? This action cannot be undone.`,
    );

    if (!confirmed) return;

    try {
      await axios.delete(`${DELETE_URL}/${product.id}`);
      await fetchProducts();
    } catch (err) {
      console.error("Error deleting product:", err);
      setError("Unable to delete the product right now.");
    }
  };

  const visibleProducts = products.filter((product) => {
    const needle = query.toLowerCase();
    return (
      String(product.tittle || "").toLowerCase().includes(needle) ||
      String(product.description || "").toLowerCase().includes(needle)
    );
  });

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
        <header className="rounded-[28px] border border-slate-200 bg-white/85 px-6 py-5 shadow-[0_14px_40px_rgba(15,23,42,0.06)] backdrop-blur">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h3 className="text-3xl font-semibold tracking-tight text-slate-950">
                Manage Products
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Add new items, update existing products, or remove old stock in
                one clean dashboard view.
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

        <section className="mt-6 rounded-[28px] border border-slate-200 bg-white p-5 shadow-[0_14px_40px_rgba(15,23,42,0.05)]">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <button
              onClick={openAddModal}
              className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-orange-400 px-4 py-3 font-semibold text-white transition hover:bg-amber-400"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </button>

            <label className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
              <Search className="h-4 w-4 text-slate-400" />
              <input
                className="w-56 bg-transparent text-sm outline-none placeholder:text-slate-400"
                type="text"
                placeholder="Search products"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
          </div>

          <div className="mt-5 overflow-hidden rounded-[24px] border border-slate-200">
            <div className="overflow-x-auto">
              <table className="min-w-full border-separate border-spacing-0">
                <thead className="bg-orange-400">
                  <tr className="text-left text-xs font-semibold uppercase tracking-wide text-white">
                    <th className="px-5 py-4">Id</th>
                    <th className="px-5 py-4">Products Name</th>
                    <th className="px-5 py-4">Cost Price</th>
                    <th className="px-5 py-4">Sell Price</th>
                    <th className="px-5 py-4">Description</th>
                    <th className="px-5 py-4">Stock</th>
                    <th className="px-5 py-4">Image</th>
                    <th className="px-5 py-4">Actions</th>
                  </tr>
                </thead>

                <tbody className="bg-white">
                  {loading ? (
                    Array.from({ length: 6 }).map((_, index) => (
                      <tr key={index} className="border-t border-slate-100">
                        <td className="px-5 py-4" colSpan={8}>
                          <div className="h-12 animate-pulse rounded-2xl bg-slate-100" />
                        </td>
                      </tr>
                    ))
                  ) : error ? (
                    <tr className="border-t border-slate-100">
                      <td
                        className="px-5 py-8 text-sm text-rose-600"
                        colSpan={8}
                      >
                        {error}
                      </td>
                    </tr>
                  ) : visibleProducts.length === 0 ? (
                    <tr className="border-t border-slate-100">
                      <td
                        className="px-5 py-8 text-sm text-slate-500"
                        colSpan={8}
                      >
                        No products found.
                      </td>
                    </tr>
                  ) : (
                    visibleProducts.map((product) => (
                      <tr
                        key={product.id}
                        className="border-t border-slate-100 align-top"
                      >
                        <td className="px-5 py-4 text-sm font-medium text-slate-900">
                          {product.id}
                        </td>
                        <td className="px-5 py-4 text-sm font-medium text-slate-900">
                          {product.tittle || "Untitled"}
                        </td>
                        <td className="px-5 py-4 text-sm text-slate-600">
                          {formatCurrency(product.costPrice)}
                        </td>
                        <td className="px-5 py-4 text-sm text-slate-600">
                          {formatCurrency(product.sellPrice)}
                        </td>
                        <td className="px-5 py-4 text-sm leading-6 text-slate-600">
                          <div className="max-w-[280px]">
                            {product.description || "No description provided."}
                          </div>
                        </td>
                        <td className="px-5 py-4 text-sm font-medium text-slate-900">
                          {Number(product.stock || 0)}
                        </td>
                        <td className="px-5 py-4">
                          <img
                            className="h-[50px] w-[50px] rounded-xl border border-orange-400 object-cover"
                            src={product.image}
                            alt={product.tittle || "Product"}
                          />
                        </td>
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => openEditModal(product)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-orange-200 bg-orange-50 text-orange-500 transition hover:bg-orange-100"
                              aria-label={`Edit ${product.tittle || "product"}`}
                            >
                              <PencilLine className="h-4 w-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDelete(product)}
                              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-rose-200 bg-rose-50 text-rose-600 transition hover:bg-rose-100"
                              aria-label={`Delete ${product.tittle || "product"}`}
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </main>

      {isModalOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 px-4 py-8 backdrop-blur-sm">
          <div className="w-full max-w-2xl overflow-hidden rounded-[32px] bg-white shadow-[0_30px_80px_rgba(15,23,42,0.25)]">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
              <div>
                <h4 className="text-2xl font-semibold text-slate-950">
                  {editingProduct ? "Update Product" : "Add Product"}
                </h4>
                <p className="mt-1 text-sm text-slate-500">
                  {editingProduct
                    ? "Edit the product information and save your changes."
                    : "Fill in the fields below to create a new product."}
                </p>
              </div>

              <button
                type="button"
                onClick={closeModal}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-500 transition hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="px-6 py-6">
              <div className="grid gap-4 md:grid-cols-2">
                <label className="grid gap-2 md:col-span-2">
                  <span className="text-sm font-medium text-slate-700">
                    Product Name
                  </span>
                  <input
                    name="tittle"
                    value={form.tittle}
                    onChange={handleChange}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                    placeholder="Enter product name"
                    required
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-medium text-slate-700">
                    Cost Price
                  </span>
                  <input
                    name="costPrice"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.costPrice}
                    onChange={handleChange}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                    placeholder="0"
                    required
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-medium text-slate-700">
                    Sell Price
                  </span>
                  <input
                    name="sellPrice"
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.sellPrice}
                    onChange={handleChange}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                    placeholder="0"
                    required
                  />
                </label>

                <label className="grid gap-2">
                  <span className="text-sm font-medium text-slate-700">
                    Stock
                  </span>
                  <input
                    name="stock"
                    type="number"
                    min="0"
                    step="1"
                    value={form.stock}
                    onChange={handleChange}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                    placeholder="0"
                    required
                  />
                </label>

                <label className="grid gap-2 md:col-span-2">
                  <span className="text-sm font-medium text-slate-700">
                    Image URL
                  </span>
                  <input
                    name="image"
                    value={form.image}
                    onChange={handleChange}
                    className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                    placeholder="https://..."
                    required
                  />
                </label>

                <label className="grid gap-2 md:col-span-2">
                  <span className="text-sm font-medium text-slate-700">
                    Description
                  </span>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    className="min-h-28 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-300 focus:ring-4 focus:ring-orange-100"
                    placeholder="Add a short description"
                  />
                </label>
              </div>

              {formError ? (
                <p className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
                  {formError}
                </p>
              ) : null}

              <div className="mt-6 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
                  disabled={saving}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-orange-400 px-5 py-3 text-sm font-semibold text-white transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-70"
                  disabled={saving}
                >
                  {saving ? (
                    "Saving..."
                  ) : editingProduct ? (
                    <>
                      <PencilLine className="h-4 w-4" />
                      Update Product
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      Add Product
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </section>
  );
};

export default ManageProducts;
