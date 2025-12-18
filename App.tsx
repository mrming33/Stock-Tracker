
import React, { useState } from 'react';
import { Search, TrendingUp, DollarSign, Activity, PieChart, Info, ExternalLink, Loader2 } from 'lucide-react';
import { AppState } from './types';
import { fetchStockAnalysis } from './services/geminiService';
import ChartCard from './components/ChartCard';

const App: React.FC = () => {
  const [symbol, setSymbol] = useState('');
  const [state, setState] = useState<AppState>({
    loading: false,
    error: null,
    data: null,
  });

  const handleSearch = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!symbol.trim()) return;

    setState(prev => ({ ...prev, loading: true, error: null }));
    try {
      const data = await fetchStockAnalysis(symbol);
      setState({ loading: false, data, error: null });
    } catch (err: any) {
      setState({ 
        loading: false, 
        data: null, 
        error: err.message || "An error occurred while fetching data." 
      });
    }
  };

  const formatCurrency = (val: number) => {
    if (val >= 1000000000) return `$${(val / 1000000000).toFixed(2)}B`;
    if (val >= 1000000) return `$${(val / 1000000).toFixed(2)}M`;
    return `$${val.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen pb-20 text-slate-100">
      {/* Header & Search */}
      <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-500 p-2 rounded-lg shadow-lg shadow-indigo-500/20">
              <Activity className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-cyan-400">
              MarketInsight
            </h1>
          </div>
          
          <form onSubmit={handleSearch} className="flex-1 max-w-md relative group">
            <input 
              type="text"
              placeholder="Enter Stock Symbol (e.g. NVDA, TSLA, AAPL)..."
              className="w-full pl-10 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all text-slate-100 placeholder:text-slate-500"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value)}
            />
            <Search className="absolute left-3 top-2.5 text-slate-500 w-5 h-5 group-focus-within:text-indigo-400 transition-colors" />
            <button 
              type="submit"
              disabled={state.loading}
              className="absolute right-2 top-1.5 px-3 py-1 bg-indigo-600 text-white rounded-lg hover:bg-indigo-500 transition-all disabled:opacity-50 font-medium text-sm flex items-center gap-2"
            >
              {state.loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Analyze'}
            </button>
          </form>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        {!state.data && !state.loading && !state.error && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="bg-slate-900/50 p-8 rounded-full mb-8 border border-slate-800 shadow-2xl">
              <TrendingUp className="w-16 h-16 text-indigo-400 animate-pulse" />
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">Professional Stock Intelligence</h2>
            <p className="text-slate-400 max-w-lg text-lg leading-relaxed">
              Analyze historical performance with precision. Visualizing 12 weeks of pricing and 3 years of quarterly growth.
            </p>
          </div>
        )}

        {state.loading && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="relative h-24 w-24 mb-10">
              <div className="absolute inset-0 rounded-full border-4 border-slate-800 border-t-indigo-500 animate-spin"></div>
              <div className="absolute inset-4 rounded-full border-4 border-slate-800 border-b-cyan-500 animate-spin-reverse"></div>
            </div>
            <h2 className="text-2xl font-semibold text-white">Synthesizing Market Data</h2>
            <p className="text-slate-500 mt-3 text-lg">Retrieving financial reports for {symbol.toUpperCase()}...</p>
          </div>
        )}

        {state.error && (
          <div className="bg-red-950/30 border border-red-900/50 p-6 rounded-2xl flex items-start gap-4 mt-8 animate-in fade-in zoom-in duration-300">
            <div className="bg-red-500/20 p-2 rounded-lg">
              <Info className="text-red-400 w-6 h-6 flex-shrink-0" />
            </div>
            <div>
              <h3 className="text-red-200 font-bold text-lg">Analysis Interrupted</h3>
              <p className="text-red-400/80 mt-1">{state.error}</p>
              <button 
                onClick={() => setState(prev => ({ ...prev, error: null }))}
                className="mt-4 text-sm font-medium text-red-300 underline underline-offset-4 hover:text-red-100"
              >
                Dismiss
              </button>
            </div>
          </div>
        )}

        {state.data && (
          <div className="space-y-10 animate-in fade-in slide-in-from-bottom-6 duration-700 ease-out">
            {/* Stock Overview Header */}
            <div className="glass-card p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 blur-[100px] -mr-32 -mt-32"></div>
              <div className="relative flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div>
                  <div className="flex items-center gap-4 mb-2">
                    <span className="px-3 py-1 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold rounded-full uppercase tracking-wider">
                      {state.data.symbol}
                    </span>
                    <h2 className="text-4xl font-black text-white tracking-tight">{state.data.companyName}</h2>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-indigo-400 tracking-tighter">
                        {state.data.currentPrice.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                      <span className="text-sm font-semibold text-slate-500 uppercase tracking-widest">{state.data.currency}</span>
                    </div>
                  </div>
                </div>
                
                {state.data.sources.length > 0 && (
                  <div className="flex flex-col items-end gap-3">
                    <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                      <ExternalLink className="w-3 h-3" /> VERIFIED SOURCES
                    </span>
                    <div className="flex flex-wrap justify-end gap-2">
                      {state.data.sources.slice(0, 3).map((source, i) => (
                        <a 
                          key={i} 
                          href={source.uri} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="text-[10px] px-3 py-1.5 bg-slate-800/50 border border-slate-700 text-slate-300 rounded-full hover:bg-slate-700 hover:text-white transition-all"
                        >
                          {source.title.length > 25 ? source.title.substring(0, 25) + '...' : source.title}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Grid of Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <ChartCard 
                title="Price Trend (12 Weeks)"
                description="Weekly closing levels visualize current market momentum."
                type="area"
                data={state.data.priceHistory}
                xAxisKey="date"
                dataKeys={[{ key: 'price', color: '#6366f1', name: 'Price' }]}
                valueFormatter={(v) => `$${v.toFixed(2)}`}
              />

              <ChartCard 
                title="Revenue (Last 12 Quarters)"
                description="Top-line growth trajectory over 3 fiscal years."
                type="bar"
                data={state.data.financials}
                xAxisKey="quarter"
                dataKeys={[{ key: 'revenue', color: '#10b981', name: 'Revenue' }]}
                valueFormatter={formatCurrency}
              />

              <ChartCard 
                title="Net Profit (Last 12 Quarters)"
                description="Quarterly earnings visualization for profitability analysis."
                type="bar"
                data={state.data.financials}
                xAxisKey="quarter"
                dataKeys={[{ key: 'profit', color: '#f59e0b', name: 'Net Profit' }]}
                valueFormatter={formatCurrency}
              />

              <ChartCard 
                title="Valuation Trend (P/E Ratio)"
                description="Historical P/E fluctuation across 12 quarters."
                type="line"
                data={state.data.financials}
                xAxisKey="quarter"
                dataKeys={[{ key: 'peRatio', color: '#d946ef', name: 'P/E Ratio' }]}
                valueFormatter={(v) => v.toFixed(2)}
              />
            </div>

            {/* Data Table */}
            <div className="glass-card rounded-3xl overflow-hidden shadow-2xl border-slate-800/50">
              <div className="p-8 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="bg-slate-800 p-2 rounded-lg">
                    <PieChart className="text-indigo-400 w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-xl text-white">Full Financial Statement (12 Quarters)</h3>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-separate border-spacing-0">
                  <thead>
                    <tr className="bg-slate-900/50 text-slate-400 uppercase text-[10px] font-black tracking-[0.2em]">
                      <th className="px-8 py-5 border-b border-slate-800">Quarter</th>
                      <th className="px-8 py-5 border-b border-slate-800 text-right">Revenue</th>
                      <th className="px-8 py-5 border-b border-slate-800 text-right">Net Profit</th>
                      <th className="px-8 py-5 border-b border-slate-800 text-right">P/E Ratio</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {state.data.financials.map((row, i) => (
                      <tr key={i} className="hover:bg-slate-800/30 transition-colors group">
                        <td className="px-8 py-5 font-bold text-slate-200 group-hover:text-white">{row.quarter}</td>
                        <td className="px-8 py-5 text-right text-emerald-400 font-mono font-medium">{formatCurrency(row.revenue)}</td>
                        <td className="px-8 py-5 text-right text-amber-400 font-mono font-medium">{formatCurrency(row.profit)}</td>
                        <td className="px-8 py-5 text-right text-fuchsia-400 font-mono font-medium">{row.peRatio.toFixed(2)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="mt-32 text-center text-slate-600 text-xs px-4">
        <div className="max-w-md mx-auto py-8 border-t border-slate-900">
          <p className="font-medium tracking-widest uppercase mb-2">MarketInsight Terminal</p>
          <p>© {new Date().getFullYear()} Intelligent Stock Intelligence. Grounded by Gemini 3 Pro.</p>
          <p className="mt-4 italic opacity-50">Market data may be delayed. Not financial advice.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
