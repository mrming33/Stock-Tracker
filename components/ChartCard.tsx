
import React from 'react';
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  BarChart, 
  Bar, 
  Legend,
  AreaChart,
  Area
} from 'recharts';

interface ChartCardProps {
  title: string;
  description: string;
  type: 'line' | 'bar' | 'area';
  data: any[];
  dataKeys: { key: string; color: string; name?: string }[];
  xAxisKey: string;
  valueFormatter?: (value: number) => string;
}

const ChartCard: React.FC<ChartCardProps> = ({ 
  title, 
  description, 
  type, 
  data, 
  dataKeys, 
  xAxisKey,
  valueFormatter = (v) => v.toString()
}) => {
  const gridColor = "#1e293b"; // slate-800
  const tickColor = "#94a3b8"; // slate-400

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 10, right: 10, left: 10, bottom: 0 },
    };

    const tooltipStyle = {
      backgroundColor: '#0f172a',
      border: '1px solid #334155',
      borderRadius: '12px',
      color: '#f8fafc',
      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.5)'
    };

    switch (type) {
      case 'line':
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis 
              dataKey={xAxisKey} 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: tickColor, fontSize: 11 }} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: tickColor, fontSize: 11 }}
              tickFormatter={valueFormatter}
            />
            <Tooltip 
              contentStyle={tooltipStyle}
              itemStyle={{ color: '#f8fafc' }}
              formatter={valueFormatter}
            />
            <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
            {dataKeys.map((dk) => (
              <Line 
                key={dk.key}
                type="monotone" 
                dataKey={dk.key} 
                stroke={dk.color} 
                strokeWidth={3} 
                dot={{ r: 3, fill: dk.color, strokeWidth: 2, stroke: '#0f172a' }}
                activeDot={{ r: 5, strokeWidth: 0 }}
                name={dk.name || dk.key}
              />
            ))}
          </LineChart>
        );
      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis 
              dataKey={xAxisKey} 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: tickColor, fontSize: 11 }} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: tickColor, fontSize: 11 }}
              tickFormatter={valueFormatter}
            />
            <Tooltip 
              contentStyle={tooltipStyle}
              itemStyle={{ color: '#f8fafc' }}
              formatter={valueFormatter}
            />
            <Legend iconType="circle" wrapperStyle={{ paddingTop: '20px', fontSize: '12px' }} />
            {dataKeys.map((dk) => (
              <Bar 
                key={dk.key}
                dataKey={dk.key} 
                fill={dk.color} 
                radius={[4, 4, 0, 0]}
                name={dk.name || dk.key}
              />
            ))}
          </BarChart>
        );
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              {dataKeys.map((dk) => (
                <linearGradient key={`grad-${dk.key}`} id={`color-${dk.key}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={dk.color} stopOpacity={0.4}/>
                  <stop offset="95%" stopColor={dk.color} stopOpacity={0}/>
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />
            <XAxis 
              dataKey={xAxisKey} 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: tickColor, fontSize: 11 }} 
            />
            <YAxis 
              axisLine={false} 
              tickLine={false} 
              tick={{ fill: tickColor, fontSize: 11 }}
              tickFormatter={valueFormatter}
            />
            <Tooltip 
              contentStyle={tooltipStyle}
              itemStyle={{ color: '#f8fafc' }}
              formatter={valueFormatter}
            />
            {dataKeys.map((dk) => (
              <Area 
                key={dk.key}
                type="monotone" 
                dataKey={dk.key} 
                stroke={dk.color} 
                strokeWidth={3}
                fillOpacity={1} 
                fill={`url(#color-${dk.key})`}
                name={dk.name || dk.key}
              />
            ))}
          </AreaChart>
        );
    }
  };

  return (
    <div className="glass-card p-6 rounded-2xl shadow-xl transition-all hover:border-slate-600">
      <div className="mb-4">
        <h3 className="text-lg font-bold text-slate-100">{title}</h3>
        <p className="text-sm text-slate-400">{description}</p>
      </div>
      <div className="h-[300px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          {renderChart()}
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default ChartCard;
