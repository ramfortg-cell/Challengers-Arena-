import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from 'recharts';
import { TrendingUp, Award, Target, History } from 'lucide-react';

const performanceData = [
  { name: 'Lun', score: 400 },
  { name: 'Mar', score: 300 },
  { name: 'Mer', score: 600 },
  { name: 'Jeu', score: 800 },
  { name: 'Ven', score: 500 },
  { name: 'Sam', score: 900 },
  { name: 'Dim', score: 950 },
];

const rubricProgress = [
  { name: 'Bible', value: 85 },
  { name: 'Curriculum', value: 70 },
  { name: 'Sciences', value: 90 },
  { name: 'Histoire', value: 65 },
  { name: 'Sport', value: 40 },
];

const COLORS = ['#FF8C00', '#FF8C00', '#FF8C00', '#FF8C00', '#FF8C00'];

export default function Stats() {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white/5 rounded-lg text-accent-orange border border-white/10">
          <TrendingUp size={28} />
        </div>
        <div>
          <h1 className="text-3xl font-black uppercase tracking-tighter">Données Analytiques</h1>
          <p className="text-[10px] font-bold opacity-40 uppercase tracking-widest leading-none">Analyse de performance neurale</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Performance Line Chart */}
        <div className="lg:col-span-2 glass-panel p-6">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold uppercase tracking-widest flex items-center gap-2">
              <History size={14} className="text-accent-orange" /> Progression Temporelle
            </h3>
            <select className="bg-transparent text-[10px] font-bold uppercase outline-none opacity-50">
              <option>7 DERNIERS JOURS</option>
              <option>30 DERNIERS JOURS</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis 
                  dataKey="name" 
                  stroke="rgba(255,255,255,0.3)" 
                  fontSize={10} 
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis 
                  stroke="rgba(255,255,255,0.3)" 
                  fontSize={10}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#002366', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                  itemStyle={{ color: '#FF8C00', fontWeight: 'bold' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#FF8C00" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#FF8C00' }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Trophies & Rankings */}
        <div className="space-y-6">
          <div className="glass-panel p-6 bg-accent-orange text-white">
            <div className="flex items-center gap-3 mb-4">
              <Award size={20} />
              <h3 className="text-xs font-bold uppercase tracking-widest">Classement ARENA</h3>
            </div>
            <div className="text-4xl font-black mb-1">#004</div>
            <p className="text-[10px] font-bold uppercase opacity-80 mb-6">Top 5% mondial</p>
            <div className="space-y-2">
              <div className="flex justify-between text-[9px] font-bold uppercase">
                <span>Vers le rang #3</span>
                <span>450 pts requis</span>
              </div>
              <div className="w-full h-1 bg-black/20 rounded-full overflow-hidden">
                <div className="h-full bg-white w-3/4" />
              </div>
            </div>
          </div>

          <div className="glass-panel p-6">
             <h3 className="text-xs font-bold uppercase tracking-widest mb-6 flex items-center gap-2">
               <Target size={14} className="text-accent-orange" /> Point de focus
             </h3>
             <p className="text-xs opacity-60 leading-relaxed mb-4">
               Vos résultats en <strong>Histoire</strong> sont en baisse de 12% cette semaine. Un entraînement ciblé est suggéré.
             </p>
             <button className="w-full py-2 bg-white/5 rounded text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
               Lancer FOCUS
             </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Rubric Master Comparison */}
        <div className="glass-panel p-6">
           <h3 className="text-xs font-bold uppercase tracking-widest mb-8">Maîtrise par Rubrique (%)</h3>
           <div className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                 <BarChart data={rubricProgress} layout="vertical">
                    <XAxis type="number" hide />
                    <YAxis 
                       dataKey="name" 
                       type="category" 
                       stroke="rgba(255,255,255,0.5)" 
                       fontSize={10}
                       width={80}
                       tickLine={false}
                       axisLine={false}
                    />
                    <Tooltip 
                       cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                       contentStyle={{ backgroundColor: '#002366', border: '1px solid rgba(255,255,255,0.1)' }}
                    />
                    <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={20}>
                       {rubricProgress.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} opacity={entry.value/100 + 0.2} />
                       ))}
                    </Bar>
                 </BarChart>
              </ResponsiveContainer>
           </div>
        </div>

        <div className="glass-panel p-6 overflow-hidden">
           <h3 className="text-xs font-bold uppercase tracking-widest mb-8">Historique des Médailles</h3>
           <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
                <div key={i} className={`aspect-square rounded-full border-2 flex items-center justify-center ${i <= 3 ? 'border-accent-orange bg-accent-orange/10 text-accent-orange' : 'border-white/5 bg-white/5 opacity-20'}`}>
                   <Award size={20} />
                </div>
              ))}
           </div>
           <div className="mt-8 text-center">
              <p className="text-[10px] font-bold opacity-30 uppercase tracking-widest">3 Médailles d'Argent // 4 Médailles de Bronze</p>
           </div>
        </div>
      </div>
    </div>
  );
}
