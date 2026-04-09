import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  Legend, AreaChart, Area, BarChart, Bar, Cell 
} from 'recharts';
import { 
  Info, ExternalLink, Menu, X, Thermometer, Globe, Activity, 
  ArrowRight, Wind, Droplets, Waves, AlertTriangle 
} from 'lucide-react';

// --- DATASETS ---

// 1. Global Temperature Anomaly (1974-2024)
const tempAnomalyData = [
  { year: 1974, value: -0.07 }, { year: 1975, value: -0.01 }, { year: 1976, value: -0.10 }, { year: 1977, value: 0.18 }, { year: 1978, value: 0.07 },
  { year: 1979, value: 0.17 }, { year: 1980, value: 0.27 }, { year: 1981, value: 0.33 }, { year: 1982, value: 0.13 }, { year: 1983, value: 0.31 },
  { year: 1984, value: 0.16 }, { year: 1985, value: 0.12 }, { year: 1986, value: 0.19 }, { year: 1987, value: 0.33 }, { year: 1988, value: 0.41 },
  { year: 1989, value: 0.29 }, { year: 1990, value: 0.44 }, { year: 1991, value: 0.43 }, { year: 1992, value: 0.23 }, { year: 1993, value: 0.24 },
  { year: 1994, value: 0.32 }, { year: 1995, value: 0.46 }, { year: 1996, value: 0.35 }, { year: 1997, value: 0.48 }, { year: 1998, value: 0.63 },
  { year: 1999, value: 0.42 }, { year: 2000, value: 0.42 }, { year: 2001, value: 0.55 }, { year: 2002, value: 0.63 }, { year: 2003, value: 0.62 },
  { year: 2004, value: 0.55 }, { year: 2005, value: 0.69 }, { year: 2006, value: 0.63 }, { year: 2007, value: 0.66 }, { year: 2008, value: 0.54 },
  { year: 2009, value: 0.64 }, { year: 2010, value: 0.71 }, { year: 2011, value: 0.60 }, { year: 2012, value: 0.63 }, { year: 2013, value: 0.65 },
  { year: 2014, value: 0.74 }, { year: 2015, value: 0.87 }, { year: 2016, value: 0.99 }, { year: 2017, value: 0.90 }, { year: 2018, value: 0.83 },
  { year: 2019, value: 0.98 }, { year: 2020, value: 1.02 }, { year: 2021, value: 0.85 }, { year: 2022, value: 0.89 }, { year: 2023, value: 1.17 },
  { year: 2024, value: 1.20 }
];

// 2. Atmospheric CO2 Concentration (ppm) - Selected years
const co2Data = [
  { year: 1974, value: 330.18 }, { year: 1984, value: 344.58 }, { year: 1994, value: 358.83 },
  { year: 2004, value: 377.52 }, { year: 2014, value: 398.65 }, { year: 2024, value: 425.22 }
];

// 3. Global Sea Level Change (mm) - 1993 to 2024
const seaLevelData = [
  { year: 1993, value: 0 }, { year: 1995, value: 6.4 }, { year: 1997, value: 12.8 }, { year: 1999, value: 19.2 },
  { year: 2001, value: 25.6 }, { year: 2003, value: 32.0 }, { year: 2005, value: 38.4 }, { year: 2007, value: 44.8 },
  { year: 2009, value: 51.2 }, { year: 2011, value: 57.6 }, { year: 2013, value: 64.0 }, { year: 2015, value: 70.4 },
  { year: 2017, value: 76.8 }, { year: 2019, value: 83.2 }, { year: 2021, value: 89.6 }, { year: 2023, value: 96.0 },
  { year: 2024, value: 101.2 }
];

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* HEADER */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="bg-orange-500 p-1.5 rounded-lg">
                <Thermometer className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900">ClimatePulse</span>
            </div>
            
            <nav className="hidden md:flex items-center gap-8">
              <a href="#" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors">Home</a>
              <a href="#temperature" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors">Temperature</a>
              <a href="#co2" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors">CO2 Levels</a>
              <a href="#sealevel" className="text-sm font-medium text-slate-600 hover:text-orange-600 transition-colors">Sea Level</a>
              <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-slate-800 transition-all">
                Get Involved
              </button>
            </nav>

            <button className="md:hidden p-2 text-slate-600" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-200 px-4 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
            <a href="#" className="text-lg font-semibold text-slate-900" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#temperature" className="text-lg font-semibold text-slate-900" onClick={() => setIsMenuOpen(false)}>Temperature</a>
            <a href="#co2" className="text-lg font-semibold text-slate-900" onClick={() => setIsMenuOpen(false)}>CO2 Levels</a>
            <a href="#sealevel" className="text-lg font-semibold text-slate-900" onClick={() => setIsMenuOpen(false)}>Sea Level</a>
            <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold mt-2">
              Get Involved
            </button>
          </div>
        )}
      </header>

      <main className="flex-grow">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden bg-slate-900 py-24 sm:py-32">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute inset-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:40px_40px]"></div>
          </div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-widest mb-6">
                <Activity size={14} /> Multi-Indicator Analysis
              </div>
              <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight mb-8 leading-[1.1]">
                The Pulse of <span className="text-orange-500 text-glow">Our Planet</span>
              </h1>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed">
                Climate change isn't just one number. It's a complex web of rising temperatures, surging CO2, and expanding oceans. Explore the data that defines our era.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#temperature" className="bg-orange-500 text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-orange-600 transition-all flex items-center gap-2 group shadow-lg shadow-orange-500/20">
                  Start Exploring <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 1. TEMPERATURE SECTION */}
        <section id="temperature" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12 items-start">
              <div className="lg:col-span-1">
                <div className="inline-flex p-3 rounded-2xl bg-orange-50 text-orange-600 mb-6">
                  <Thermometer size={32} />
                </div>
                <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Global Temperature Anomaly</h2>
                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                  The most direct indicator of climate change. This chart shows how much the Earth's surface temperature has deviated from the 20th-century average.
                </p>
                <div className="p-6 bg-white rounded-2xl border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-4 text-orange-600">
                    <AlertTriangle size={20} />
                    <span className="font-bold uppercase tracking-wider text-xs">Critical Insight</span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    The last 10 years are the warmest on record. We are currently at <strong>+1.20°C</strong> above the baseline, approaching the 1.5°C threshold set by the Paris Agreement.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-200 p-6 md:p-10">
                <div className="h-[450px] w-full">
                  <ResponsiveContainer width="100%" height="100%" minHeight={400}>
                    <AreaChart data={tempAnomalyData}>
                      <defs>
                        <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#f97316" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#f97316" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis 
                        dataKey="year" 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#94a3b8', fontSize: 12}} 
                        dy={10}
                      />
                      <YAxis 
                        axisLine={false} 
                        tickLine={false} 
                        tick={{fill: '#94a3b8', fontSize: 12}}
                        tickFormatter={(v) => `${v > 0 ? '+' : ''}${v}°`}
                      />
                      <Tooltip 
                        contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ color: '#f97316', fontWeight: 'bold' }}
                      />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        name="Temp Anomaly"
                        stroke="#f97316" 
                        strokeWidth={4} 
                        fillOpacity={1} 
                        fill="url(#colorTemp)" 
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. CO2 SECTION */}
        <section id="co2" className="py-24 bg-slate-900 text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-orange-500/5 blur-3xl rounded-full -translate-y-1/2 translate-x-1/2"></div>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="order-2 lg:order-1">
                <div className="bg-white/5 rounded-3xl border border-white/10 p-8 md:p-12">
                  <h3 className="text-xl font-bold mb-8 flex items-center gap-3">
                    <Wind className="text-orange-500" /> Atmospheric CO2 (ppm)
                  </h3>
                  <div className="h-[350px] w-full">
                    <ResponsiveContainer width="100%" height="100%" minHeight={300}>
                      <BarChart data={co2Data}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(255,255,255,0.05)" />
                        <XAxis 
                          dataKey="year" 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{fill: '#64748b', fontSize: 12}} 
                        />
                        <YAxis 
                          axisLine={false} 
                          tickLine={false} 
                          tick={{fill: '#64748b', fontSize: 12}}
                          domain={[300, 450]}
                        />
                        <Tooltip 
                          cursor={{fill: 'rgba(255,255,255,0.05)'}}
                          contentStyle={{ backgroundColor: '#0f172a', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }}
                        />
                        <Bar dataKey="value" name="CO2 Level" radius={[8, 8, 0, 0]}>
                          {co2Data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={index === co2Data.length - 1 ? '#f97316' : '#334155'} />
                          ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
              
              <div className="order-1 lg:order-2">
                <div className="inline-flex p-3 rounded-2xl bg-white/5 text-orange-500 mb-6">
                  <Droplets size={32} />
                </div>
                <h2 className="text-4xl font-bold mb-6 tracking-tight">The Greenhouse Driver</h2>
                <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                  Carbon dioxide (CO2) is the primary greenhouse gas emitted through human activities. In 2024, levels reached <strong>425 ppm</strong>—the highest in at least 800,000 years.
                </p>
                <div className="grid grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <span className="block text-3xl font-bold text-white mb-1">28%</span>
                    <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Increase since 1974</span>
                  </div>
                  <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <span className="block text-3xl font-bold text-orange-500 mb-1">425</span>
                    <span className="text-xs uppercase tracking-widest text-slate-500 font-bold">Current PPM</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SEA LEVEL SECTION */}
        <section id="sealevel" className="py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <div className="inline-flex p-3 rounded-2xl bg-blue-50 text-blue-600 mb-6">
                <Waves size={32} />
              </div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">Global Sea Level Rise</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                As the planet warms, ice sheets melt and sea water expands. Since 1993, satellite altimetry has tracked a steady and accelerating rise in global mean sea level.
              </p>
            </div>

            <div className="bg-white rounded-3xl shadow-xl shadow-blue-900/5 border border-slate-200 p-6 md:p-12">
              <div className="h-[400px] w-full">
                <ResponsiveContainer width="100%" height="100%" minHeight={350}>
                  <LineChart data={seaLevelData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis 
                      dataKey="year" 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}} 
                    />
                    <YAxis 
                      axisLine={false} 
                      tickLine={false} 
                      tick={{fill: '#94a3b8', fontSize: 12}}
                      tickFormatter={(v) => `${v}mm`}
                    />
                    <Tooltip 
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                    />
                    <Line 
                      type="stepAfter" 
                      dataKey="value" 
                      name="Sea Level Rise"
                      stroke="#3b82f6" 
                      strokeWidth={4} 
                      dot={{ r: 6, fill: '#3b82f6', strokeWidth: 0 }}
                      activeDot={{ r: 8, stroke: '#fff', strokeWidth: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-12 grid md:grid-cols-3 gap-8 border-t border-slate-100 pt-12">
                <div className="flex gap-4">
                  <div className="w-1 h-12 bg-blue-500 rounded-full"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Thermal Expansion</h4>
                    <p className="text-sm text-slate-500">Warmer water takes up more space, accounting for about 1/3 of the rise.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 h-12 bg-blue-400 rounded-full"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Ice Sheet Melt</h4>
                    <p className="text-sm text-slate-500">Melting glaciers and ice sheets in Greenland and Antarctica add water to the ocean.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-1 h-12 bg-blue-300 rounded-full"></div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-1">Coastal Impact</h4>
                    <p className="text-sm text-slate-500">Rising seas increase the frequency of high-tide flooding and storm surges.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer id="data" className="bg-slate-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-orange-500 p-1.5 rounded-lg">
                  <Thermometer className="text-white" size={20} />
                </div>
                <span className="text-xl font-bold tracking-tight">ClimatePulse</span>
              </div>
              <p className="text-slate-400 max-w-md mb-8 leading-relaxed">
                An educational initiative dedicated to making climate data accessible and understandable for students and educators worldwide.
              </p>
              <div className="flex gap-4">
                <a href="https://data.giss.nasa.gov/gistemp/" target="_blank" className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2">
                  NASA GISS Data <ExternalLink size={14} />
                </a>
              </div>
            </div>
            
            <div>
              <h6 className="font-bold mb-6 uppercase tracking-widest text-xs text-slate-500 text-glow">Navigation</h6>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Home</a></li>
                <li><a href="#temperature" className="hover:text-white transition-colors">Temperature</a></li>
                <li><a href="#co2" className="hover:text-white transition-colors">CO2 Levels</a></li>
                <li><a href="#sealevel" className="hover:text-white transition-colors">Sea Level</a></li>
              </ul>
            </div>
            
            <div>
              <h6 className="font-bold mb-6 uppercase tracking-widest text-xs text-slate-500 text-glow">Resources</h6>
              <ul className="space-y-4 text-sm text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Lesson Plans</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Educator Guide</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Student Activities</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Glossary</a></li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
            <p>© 2026 ClimatePulse Project. Built for educational purposes.</p>
            <div className="flex gap-8">
              <a href="#" className="hover:text-white">Privacy Policy</a>
              <a href="#" className="hover:text-white">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;