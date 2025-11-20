import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export const SalesChart = ({ data, height = 300 }) => {
  return (
    <div className="bg-white dark:bg-neutral-800 rounded-2xl shadow-sm border border-neutral-200 dark:border-neutral-700 p-6">
      <h3 className="text-lg font-semibold text-neutral-900 dark:text-white mb-4">
        Sales Overview
      </h3>
      <ResponsiveContainer width="100%" height={height}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis 
            dataKey="date" 
            className="text-sm"
            tick={{ fill: 'currentColor' }}
          />
          <YAxis className="text-sm" tick={{ fill: 'currentColor' }} />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: 'rgb(255 255 255 / 0.8)',
              border: '1px solid rgb(229 231 235)',
              borderRadius: '0.75rem',
              backdropFilter: 'blur(4px)'
            }}
          />
          <Line 
            type="monotone" 
            dataKey="sales" 
            stroke="rgb(59 130 246)" 
            strokeWidth={2}
            dot={{ fill: 'rgb(59 130 246)' }}
          />
          <Line 
            type="monotone" 
            dataKey="revenue" 
            stroke="rgb(16 185 129)" 
            strokeWidth={2}
            dot={{ fill: 'rgb(16 185 129)' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};