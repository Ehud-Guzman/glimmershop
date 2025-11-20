import React, { useState } from "react";
import { motion } from "framer-motion";
import { Calendar, TrendingUp, Users, ShoppingCart, DollarSign } from "lucide-react";
import { SalesChart } from "../components/charts/SalesChart";
import { StatsChart } from "../components/charts/StatsChart";
import { useApi } from "../hooks/useApi";
import { adminApi } from "../services/adminApi";

const Analytics = () => {
  const [timeRange, setTimeRange] = useState("30d");
  
  const { data: analyticsData, loading } = useApi(
    () => adminApi.getAnalytics(timeRange),
    {
      salesData: [],
      userStats: [],
      revenue: 0,
      orders: 0,
      newUsers: 0
    }
  );

  const timeRanges = [
    { value: "7d", label: "Last 7 days" },
    { value: "30d", label: "Last 30 days" },
    { value: "90d", label: "Last 90 days" },
    { value: "1y", label: "Last year" }
  ];

  const statsCards = [
    {
      title: "Total Revenue",
      value: `$${analyticsData.revenue?.toLocaleString() || "0"}`,
      icon: DollarSign,
      change: "+12.5%",
      color: "green"
    },
    {
      title: "Total Orders",
      value: analyticsData.orders?.toLocaleString() || "0",
      icon: ShoppingCart,
      change: "+8.2%",
      color: "blue"
    },
    {
      title: "New Users",
      value: analyticsData.newUsers?.toLocaleString() || "0",
      icon: Users,
      change: "+15.3%",
      color: "purple"
    },
    {
      title: "Growth Rate",
      value: "24.8%",
      icon: TrendingUp,
      change: "+3.1%",
      color: "orange"
    }
  ];

  const userStatsBars = [
    { dataKey: "users", fill: "rgb(59 130 246)" },
    { dataKey: "orders", fill: "rgb(16 185 129)" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white">
            Analytics Dashboard
          </h1>
          <p className="text-neutral-600 dark:text-neutral-400 mt-1">
            Track your store performance and growth
          </p>
        </div>
        
        <div className="flex items-center space-x-2">
          <Calendar className="w-4 h-4 text-neutral-400" />
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value)}
            className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
          >
            {timeRanges.map((range) => (
              <option key={range.value} value={range.value}>
                {range.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {statsCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6"
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-sm font-medium text-neutral-600 dark:text-neutral-400 mb-1">
                  {stat.title}
                </p>
                <h3 className="text-2xl font-bold text-neutral-900 dark:text-white">
                  {stat.value}
                </h3>
                <p className="text-sm text-green-600 dark:text-green-400 mt-1">
                  {stat.change} from last period
                </p>
              </div>
              <div className="p-2 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                <stat.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalesChart 
          data={analyticsData.salesData} 
          height={400}
        />
        
        <StatsChart 
          data={analyticsData.userStats}
          bars={userStatsBars}
          height={400}
        />
      </div>

      {/* Additional Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
          <h4 className="font-semibold text-neutral-900 dark:text-white mb-4">
            Top Products
          </h4>
          <div className="space-y-3">
            {analyticsData.topProducts?.map((product, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  {product.name}
                </span>
                <span className="font-semibold text-neutral-900 dark:text-white">
                  {product.orders} orders
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
          <h4 className="font-semibold text-neutral-900 dark:text-white mb-4">
            Customer Regions
          </h4>
          <div className="space-y-3">
            {analyticsData.customerRegions?.map((region, index) => (
              <div key={index} className="flex justify-between items-center">
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  {region.region}
                </span>
                <span className="font-semibold text-neutral-900 dark:text-white">
                  {region.customers}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
          <h4 className="font-semibold text-neutral-900 dark:text-white mb-4">
            Conversion Rate
          </h4>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary-600 mb-2">
              {analyticsData.conversionRate || "2.4"}%
            </div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Visitor to customer conversion
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;