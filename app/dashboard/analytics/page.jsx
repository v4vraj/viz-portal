'use client';

import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { MoreVertical } from 'lucide-react';

const chartData = [
  { month: 'Jan 2022', value: 0 },
  { month: 'Apr 2022', value: 100 },
  { month: 'Mar 2022', value: 150 },
  { month: 'May 2023', value: 200 },
  { month: 'Jun 2023', value: 180 },
  { month: 'Sep 2023', value: 250 },
  { month: 'Nov 2023', value: 300 },
];

const pincodeData = [
  { pincode: '900311', interiors: 1091, exteriors: 183, total: 1274 },
  { pincode: '900574', interiors: 1377, exteriors: 138, total: 1515 },
  { pincode: '906303', interiors: 967, exteriors: 107, total: 1074 },
  { pincode: '906734', interiors: 854, exteriors: 135, total: 989 },
  { pincode: '904402', interiors: 1200, exteriors: 42, total: 1242 },
];

const prompts = [
  'Cozy modern living room',
  'Mediterranean exterior',
  'Minimalist bedroom design',
  'Not.modern living room',
  'Creoer design alterior',
  'Cozy modern livin design',
  'Minimalist bedroom design',
  'Minimalist bedroom design',
];

export default function AnalyticsPage() {
  const [activeTab, setActiveTab] = useState('interiors');

  return (
    <div className="h-full overflow-auto">
      <div className="space-y-6">
        {/* Visualization Type Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-2 bg-slate-100">
            <TabsTrigger value="interiors">Interiors Visualizations</TabsTrigger>
            <TabsTrigger value="exteriors">Exteriors Visualizations</TabsTrigger>
          </TabsList>

          <TabsContent value="interiors" className="space-y-6">
            {/* Top Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-slate-600 font-medium">Top 10 Shades used in Visualization</p>
                    <div className="mt-4 flex justify-center gap-2 flex-wrap">
                      {Array.from({ length: 15 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-6 h-6 rounded border border-slate-300"
                          style={{
                            backgroundColor: `hsl(${200 - i * 10}, 60%, ${50 + i * 2}%)`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-slate-600 font-medium">Top 10 Textures used</p>
                    <div className="mt-4 flex justify-center gap-2 flex-wrap">
                      {Array.from({ length: 12 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded border border-slate-300 bg-slate-200"
                          style={{
                            backgroundColor: `hsl(${220 + i * 15}, 30%, ${55 + (i % 5) * 5}%)`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="pt-6">
                  <div className="text-center">
                    <p className="text-sm text-slate-600 font-medium">Top 10 Wallpapers used</p>
                    <div className="mt-4 flex justify-center gap-2 flex-wrap">
                      {Array.from({ length: 8 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-8 h-8 rounded border border-slate-300"
                          style={{
                            backgroundColor: `hsl(${160 + i * 20}, 50%, ${60 + i * 3}%)`,
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-2 gap-6">
              {/* Total Visualizations Chart */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-2xl font-bold text-slate-900">39,831</CardTitle>
                      <CardDescription>Total visualizations done</CardDescription>
                    </div>
                    <button className="p-2 hover:bg-slate-100 rounded">
                      <MoreVertical size={20} className="text-slate-400" />
                    </button>
                  </div>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={250}>
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                      <YAxis tick={{ fontSize: 12 }} />
                      <Tooltip contentStyle={{ backgroundColor: '#fff', border: '1px solid #e2e8f0' }} />
                      <Line
                        type="monotone"
                        dataKey="value"
                        stroke="#0d9488"
                        strokeWidth={2}
                        dot={false}
                        fill="#0d9488"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              {/* Latest Prompts */}
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Latest 10 Prompts entered by customers</CardTitle>
                    <button className="p-2 hover:bg-slate-100 rounded">
                      <MoreVertical size={20} className="text-slate-400" />
                    </button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 max-h-[250px] overflow-y-auto">
                    {prompts.map((prompt, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-slate-50 rounded border border-slate-200 text-sm text-slate-700"
                      >
                        {`"${prompt}"`}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Pincode Table */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Top 10 Pincodes with Total Visualizations</CardTitle>
                  <button className="p-2 hover:bg-slate-100 rounded">
                    <MoreVertical size={20} className="text-slate-400" />
                  </button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-200">
                        <th className="text-left p-3 font-semibold text-slate-900">Pincode</th>
                        <th className="text-left p-3 font-semibold text-slate-900">Tot Visualizations</th>
                        <th className="text-left p-3 font-semibold text-slate-900">Pincode</th>
                        <th className="text-left p-3 font-semibold text-slate-900">Total</th>
                        <th className="text-left p-3 font-semibold text-slate-900">Total</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pincodeData.map((row, idx) => (
                        <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50">
                          <td className="p-3 text-slate-900">{row.pincode}</td>
                          <td className="p-3 text-slate-700">{row.interiors.toLocaleString()}</td>
                          <td className="p-3 text-slate-900">{row.pincode}</td>
                          <td className="p-3 text-slate-700">{row.exteriors}</td>
                          <td className="p-3 text-slate-900 font-medium">{row.total.toLocaleString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="exteriors" className="space-y-6">
            <div className="bg-slate-50 rounded-lg p-8 text-center">
              <p className="text-slate-600 font-medium">Exteriors analytics coming soon</p>
              <p className="text-slate-500 text-sm mt-2">
                This section will display analytics for exterior visualizations
              </p>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
