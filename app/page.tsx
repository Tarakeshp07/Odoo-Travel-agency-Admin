"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Filter,
  ChevronDown,
  Users,
  User,
  MapPin,
  Activity,
  BarChart3,
  MoreVertical,
  ArrowUpRight,
  ArrowDownRight,
  X,
  Plane,
  Download,
  LogOut
} from "lucide-react";
import { useRouter } from "next/navigation";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { MOCK_USERS, POPULAR_CITIES, POPULAR_ACTIVITIES, TREND_DATA } from "./mockData";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884d8"];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("manage-users");
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState(MOCK_USERS);
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      router.push("/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    router.push("/login");
  };

  const selectedUser = users.find(u => u.id === selectedUserId);

  const toggleUserStatus = (id: number) => {
    setUsers(users.map(u =>
      u.id === id ? { ...u, status: u.status === "Active" ? "Inactive" : "Active" } : u
    ));
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter(u => u.id !== id));
    if (selectedUserId === id) setSelectedUserId(null);
  };

  const filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.lastTrip.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredCities = POPULAR_CITIES.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredActivities = POPULAR_ACTIVITIES.filter(a =>
    a.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case "manage-users":
        return (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-100">
                  <th className="px-6 py-4 font-semibold text-slate-700">User</th>
                  <th className="px-6 py-4 font-semibold text-slate-700 text-center">Trips</th>
                  <th className="px-6 py-4 font-semibold text-slate-700">Last Trip</th>
                  <th className="px-6 py-4 font-semibold text-slate-700">Status</th>
                  <th className="px-6 py-4 font-semibold text-slate-700 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredUsers.map((user) => (
                  <tr
                    key={user.id}
                    className="hover:bg-slate-50 transition-colors cursor-pointer group"
                  >
                    <td className="px-6 py-4" onClick={() => setSelectedUserId(user.id)}>
                      <div className="font-medium text-slate-900">{user.name}</div>
                      <div className="text-sm text-slate-500">{user.email}</div>
                    </td>
                    <td className="px-6 py-4 text-center" onClick={() => setSelectedUserId(user.id)}>
                      <span className="inline-flex items-center justify-center bg-blue-50 text-blue-700 rounded-full px-3 py-1 text-sm font-medium">
                        {user.trips}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-medium" onClick={() => setSelectedUserId(user.id)}>{user.lastTrip}</td>
                    <td className="px-6 py-4" onClick={() => setSelectedUserId(user.id)}>
                      <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${user.status === "Active" ? "bg-green-100 text-green-800" : "bg-slate-100 text-slate-800"
                        }`}>
                        {user.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => { e.stopPropagation(); toggleUserStatus(user.id); }}
                          className={`p-2 rounded-lg text-xs font-bold ${user.status === 'Active' ? 'text-orange-600 hover:bg-orange-50' : 'text-green-600 hover:bg-green-50'}`}
                        >
                          {user.status === 'Active' ? 'Block' : 'Unblock'}
                        </button>
                        <button
                          onClick={(e) => { e.stopPropagation(); deleteUser(user.id); }}
                          className="p-2 rounded-lg text-xs font-bold text-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredUsers.length === 0 && (
              <div className="p-12 text-center text-slate-500">
                No users found matching "{searchQuery}"
              </div>
            )}
          </div>
        );
      case "popular-cities":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCities.map((city, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                    <MapPin size={24} />
                  </div>
                  <span className={`text-sm font-medium flex items-center gap-1 ${city.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                    {city.trend} {city.trend.startsWith('+') ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-1">{city.name}</h3>
                <p className="text-slate-500 text-sm">{city.visits.toLocaleString()} visits this month</p>
              </div>
            ))}
          </div>
        );
      case "popular-activities":
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredActivities.map((activity, idx) => (
              <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center gap-6">
                <div className="p-4 bg-orange-50 rounded-2xl text-orange-600">
                  <Activity size={32} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-slate-900">{activity.name}</h3>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-slate-500 text-sm">{activity.participants} active users</span>
                    <span className="text-green-600 text-sm font-semibold flex items-center gap-1">
                      {activity.growth} growth
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        );
      case "user-trends":
        return (
          <div className="space-y-8">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-2xl font-bold text-slate-900">Analytics Overview</h2>
              <button className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all font-bold shadow-lg shadow-blue-100">
                <Download size={18} />
                Download Report
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-6">User Bookings Over Time</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={TREND_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        cursor={{ fill: '#f8fafc' }}
                      />
                      <Bar dataKey="bookings" fill="#3b82f6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
              <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-900 mb-6">User Acquisition</h3>
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={TREND_DATA}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 12 }} />
                      <Tooltip
                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      />
                      <Line type="monotone" dataKey="users" stroke="#10b981" strokeWidth={3} dot={{ r: 4, fill: '#10b981' }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
              <h3 className="text-lg font-bold text-slate-900 mb-6 self-start">Traffic Distribution</h3>
              <div className="h-64 w-full max-w-md">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={POPULAR_CITIES}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="visits"
                    >
                      {POPULAR_CITIES.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Sidebar/NavBar branding */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl">
              G
            </div>
            <span className="text-xl font-extrabold tracking-tight text-slate-900">GlobalTrotter <span className="text-blue-600">Admin</span></span>
          </div>
          <div className="flex items-center gap-6">
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
            >
              <LogOut size={18} />
              Logout
            </button>
            <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-slate-200 shadow-sm flex items-center justify-center text-slate-500 overflow-hidden">
              <User size={20} />
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        {/* Search & Filter Section */}
        <section className="bg-white p-4 rounded-2xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1 group w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search users, cities, or activities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
            />
          </div>
          <div className="flex gap-3 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors font-medium whitespace-nowrap">
              <ChevronDown size={18} />
              Group by
            </button>
            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors font-medium whitespace-nowrap">
              <Filter size={18} />
              Filter
            </button>
            <button className="flex items-center gap-2 px-5 py-3 bg-white border border-slate-200 rounded-xl text-slate-700 hover:bg-slate-50 transition-colors font-medium whitespace-nowrap">
              Sort by
              <ChevronDown size={18} />
            </button>
          </div>
        </section>

        {/* Navigation Tabs */}
        <nav className="flex flex-wrap gap-2">
          {[
            { id: "manage-users", label: "Manage Users", icon: Users },
            { id: "popular-cities", label: "Popular Cities", icon: MapPin },
            { id: "popular-activities", label: "Popular Activities", icon: Activity },
            { id: "user-trends", label: "User Trends & Analytics", icon: BarChart3 }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${activeTab === tab.id
                ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                : "bg-white text-slate-600 hover:bg-slate-50 border border-slate-100"
                }`}
            >
              <tab.icon size={20} />
              {tab.label}
            </button>
          ))}
        </nav>

        {/* Tab Content */}
        <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          {renderTabContent()}
        </section>
      </main>

      {/* Trip Details Side Panel */}
      {selectedUser && (
        <>
          <div
            className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-40 transition-opacity"
            onClick={() => setSelectedUserId(null)}
          />
          <aside className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl border-l border-slate-100 p-8 overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{selectedUser.name}'s Trips</h2>
                <p className="text-slate-500 mt-1">Total {selectedUser.trips} trips found</p>
              </div>
              <button
                onClick={() => setSelectedUserId(null)}
                className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="space-y-4">
              {selectedUser.tripDetails.map((trip: any) => (
                <div key={trip.id} className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-slate-50 transition-colors">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-white rounded-lg border border-slate-100 text-blue-600">
                      <Plane size={20} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <h4 className="font-bold text-slate-900">{trip.destination}</h4>
                        <span className="text-sm font-bold text-blue-600">{trip.amount}</span>
                      </div>
                      <p className="text-sm text-slate-500 mt-0.5">{trip.date}</p>
                      <div className="mt-3">
                        <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider ${trip.status === 'Completed' ? 'bg-green-100 text-green-700' :
                          trip.status === 'Upcoming' ? 'bg-blue-100 text-blue-700' :
                            'bg-orange-100 text-orange-700'
                          }`}>
                          {trip.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 p-6 bg-blue-600 rounded-2xl text-white">
              <h4 className="font-bold text-lg mb-2">User Insights</h4>
              <p className="text-blue-100 text-sm leading-relaxed">
                {selectedUser.name} prefers {selectedUser.lastTrip}. Consider sending a personalized discount for similar destinations.
              </p>
              <button className="mt-6 w-full py-3 bg-white text-blue-600 rounded-xl font-bold hover:bg-blue-50 transition-colors">
                Contact User
              </button>
            </div>
          </aside>
        </>
      )}
    </div>
  );
}
