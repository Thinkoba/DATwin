import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, AlertCircle, Activity, Wind, Thermometer, Radio, Plane, Zap, CloudLightning, Database } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Data Types ---
type RiskLevel = 'Green' | 'Yellow' | 'Red';

interface ComponentHealth {
  name: string;
  health: number;
  failProb: number;
  risk: RiskLevel;
}

interface Envelope {
  vmaxCurrent: string;
  vmaxNew: string;
  gmaxCurrent: string;
  gmaxNew: string;
  ceilingCurrent: string;
  ceilingNew: string;
  enduranceCurrent: string;
  enduranceNew: string;
}

interface Telemetry {
  speed: string;
  altitude: string;
  loadFactor: string;
  stressRight: string;
  stressLeft: string;
  temp1: string;
  temp2: string;
  vibration: string;
  note: string;
}

interface ScenarioData {
  id: string;
  title: string;
  telemetry: Telemetry;
  health: ComponentHealth[];
  envelope: Envelope;
  recommendation: string;
  federated: string;
}

// --- Data Definitions ---
const scenarios: ScenarioData[] = [
  {
    id: 's1',
    title: 'Scenario 1: Normal Flight',
    telemetry: {
      speed: '0.75 Mach',
      altitude: '35,000 ft',
      loadFactor: '1.2g',
      stressRight: '32%',
      stressLeft: '34%',
      temp1: '720°C',
      temp2: '715°C',
      vibration: '0.03g',
      note: 'Nominal cruise conditions.'
    },
    health: [
      { name: 'Right wing', health: 98, failProb: 1, risk: 'Green' },
      { name: 'Left wing', health: 98, failProb: 1, risk: 'Green' },
      { name: 'Engine 1', health: 96, failProb: 2, risk: 'Green' },
      { name: 'Engine 2', health: 97, failProb: 2, risk: 'Green' },
      { name: 'Airframe', health: 99, failProb: 1, risk: 'Green' },
    ],
    envelope: {
      vmaxCurrent: '0.85 Mach', vmaxNew: '0.85 Mach',
      gmaxCurrent: '+9g', gmaxNew: '+9g',
      ceilingCurrent: '41,000 ft', ceilingNew: '41,000 ft',
      enduranceCurrent: '4 hours', enduranceNew: '4.0 hours'
    },
    recommendation: 'Flight parameters nominal. Maintain current speed and altitude. No envelope restrictions required.',
    federated: 'Routine telemetry logged. Baseline stress and temperature profiles recorded at 35,000 ft / 0.75 Mach.'
  },
  {
    id: 's2',
    title: 'Scenario 2: Light Damage',
    telemetry: {
      speed: '0.65 Mach',
      altitude: '28,000 ft',
      loadFactor: '2.5g',
      stressRight: '78%',
      stressLeft: '45%',
      temp1: '890°C',
      temp2: '720°C',
      vibration: '0.12g',
      note: 'Minor shrapnel impact on right wing.'
    },
    health: [
      { name: 'Right wing', health: 54, failProb: 22, risk: 'Yellow' },
      { name: 'Left wing', health: 92, failProb: 3, risk: 'Green' },
      { name: 'Engine 1', health: 68, failProb: 18, risk: 'Yellow' },
      { name: 'Engine 2', health: 96, failProb: 2, risk: 'Green' },
      { name: 'Airframe', health: 82, failProb: 8, risk: 'Green' },
    ],
    envelope: {
      vmaxCurrent: '0.85 Mach', vmaxNew: '0.72 Mach',
      gmaxCurrent: '+9g', gmaxNew: '+4.5g',
      ceilingCurrent: '41,000 ft', ceilingNew: '32,000 ft',
      enduranceCurrent: '4 hours', enduranceNew: '3.1 hours'
    },
    recommendation: 'Caution: Right wing structural stress (78%) and Engine 1 temperature (890°C) elevated. Reduce max speed to 0.72 Mach and limit maneuvers to 4.5g. Monitor Engine 1 closely.',
    federated: 'Delta update: +46% asymmetric stress increase on right wing; +170°C surge in Engine 1. Structural anomaly signature broadcasted.'
  },
  {
    id: 's3',
    title: 'Scenario 3: Severe Damage',
    telemetry: {
      speed: '0.5 Mach',
      altitude: '18,000 ft',
      loadFactor: '3.5g',
      stressRight: '94%',
      stressLeft: '52%',
      temp1: '1020°C',
      temp2: '740°C',
      vibration: '0.28g',
      note: 'Advanced structural fatigue on right wing (warning).'
    },
    health: [
      { name: 'Right wing', health: 12, failProb: 88, risk: 'Red' },
      { name: 'Left wing', health: 88, failProb: 4, risk: 'Green' },
      { name: 'Engine 1', health: 8, failProb: 92, risk: 'Red' },
      { name: 'Engine 2', health: 94, failProb: 2, risk: 'Green' },
      { name: 'Airframe', health: 35, failProb: 45, risk: 'Yellow' },
    ],
    envelope: {
      vmaxCurrent: '0.85 Mach', vmaxNew: '0.55 Mach',
      gmaxCurrent: '+9g', gmaxNew: '+1.5g',
      ceilingCurrent: '41,000 ft', ceilingNew: '20,000 ft',
      enduranceCurrent: '4 hours', enduranceNew: '1.2 hours'
    },
    recommendation: 'CRITICAL WARNING: Failure probability exceeds 60% on Right Wing and Engine 1. Immediate return to base. Restrict maneuvers to 1.5g maximum. Descend below 15,000 ft if vibration worsens.',
    federated: 'Critical failure signature: Simultaneous right wing structural collapse prediction and Engine 1 thermal critical (>1000°C) with severe airframe vibration. Emergency profile broadcast.'
  }
];

// --- Helper UI Components ---

function RiskBadge({ risk }: { risk: RiskLevel }) {
  const styles = {
    Green: 'bg-green-500/10 text-green-400 border-green-500/20',
    Yellow: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
    Red: 'bg-red-500/10 text-red-500 border-red-500/20 animate-pulse'
  };
  return (
    <span className={`px-2.5 py-0.5 rounded-full border text-xs font-mono font-medium ${styles[risk]}`}>
      {risk}
    </span>
  );
}

// --- Main App Component ---

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('s1');

  const activeScenario = scenarios.find(s => s.id === activeTab);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans p-4 sm:p-6 lg:p-8">
      {/* Header */}
      <header className="max-w-6xl mx-auto flex items-center justify-between mb-8 border-b border-slate-800 pb-6">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600/20 p-2 rounded-lg border border-blue-500/30">
            <Plane className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center gap-2">
              DATwin System
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 font-mono">Dynamic Airworthiness Twin</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-full font-mono text-xs">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          System Online
        </div>
      </header>

      {/* Navigation */}
      <nav className="max-w-6xl mx-auto mb-8 flex flex-wrap gap-2">
        {scenarios.map(s => (
          <button
            key={s.id}
            onClick={() => setActiveTab(s.id)}
            className={`px-4 py-2 rounded-md font-medium text-sm transition-all duration-200 border ${
              activeTab === s.id
                ? 'bg-blue-600 text-white border-blue-500 shadow-[0_0_15px_rgba(37,99,235,0.3)]'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            {s.title}
          </button>
        ))}
        <button
          onClick={() => setActiveTab('bonus')}
          className={`px-4 py-2 rounded-md font-medium text-sm transition-all duration-200 border flex items-center gap-2 ${
            activeTab === 'bonus'
              ? 'bg-purple-600 text-white border-purple-500 shadow-[0_0_15px_rgba(147,51,234,0.3)]'
              : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <Zap className="w-4 h-4" />
          Variables Analysis (Bonus)
        </button>
      </nav>

      {/* Main Content Area */}
      <AnimatePresence mode="wait">
        <motion.main
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="max-w-6xl mx-auto space-y-6"
        >
          {activeTab !== 'bonus' && activeScenario ? (
             <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
               
               {/* Left Column: Raw Telemetry */}
               <div className="lg:col-span-4 space-y-6">
                 <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
                   <h2 className="text-sm font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-2 mb-4">
                     <Activity className="w-4 h-4" /> Sensors / Input
                   </h2>
                   <div className="grid grid-cols-2 gap-x-4 gap-y-3 font-mono text-sm">
                     <div className="text-slate-500">Speed:</div>
                     <div className="text-right text-white">{activeScenario.telemetry.speed}</div>
                     <div className="text-slate-500">Altitude:</div>
                     <div className="text-right text-white">{activeScenario.telemetry.altitude}</div>
                     <div className="text-slate-500">Load Factor:</div>
                     <div className="text-right text-white">{activeScenario.telemetry.loadFactor}</div>
                     <div className="text-slate-500">R Wing Stress:</div>
                     <div className="text-right text-orange-400">{activeScenario.telemetry.stressRight}</div>
                     <div className="text-slate-500">L Wing Stress:</div>
                     <div className="text-right text-white">{activeScenario.telemetry.stressLeft}</div>
                     <div className="text-slate-500">Engine 1 Temp:</div>
                     <div className="text-right text-orange-400">{activeScenario.telemetry.temp1}</div>
                     <div className="text-slate-500">Engine 2 Temp:</div>
                     <div className="text-right text-white">{activeScenario.telemetry.temp2}</div>
                     <div className="text-slate-500">Vibration:</div>
                     <div className="text-right text-white">{activeScenario.telemetry.vibration}</div>
                   </div>
                   {activeScenario.telemetry.note && (
                     <div className="mt-4 p-3 bg-slate-950 border border-slate-800 rounded-lg text-xs text-slate-400 border-l-2 border-l-blue-500">
                       Note: {activeScenario.telemetry.note}
                     </div>
                   )}
                 </section>

                 <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg">
                   <h2 className="text-sm font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-2 mb-4">
                     <Radio className="w-4 h-4" /> Federated Update
                   </h2>
                   <p className="text-sm text-slate-300 leading-relaxed">
                     {activeScenario.federated}
                   </p>
                 </section>
               </div>

               {/* Right Column: Calculations & Outputs */}
               <div className="lg:col-span-8 space-y-6">
                 
                 {/* Pilot Recommendation */}
                 <section className={`border rounded-xl p-5 shadow-lg relative overflow-hidden ${
                   activeScenario.recommendation.includes('CRITICAL') || activeScenario.recommendation.includes('Immediate')
                    ? 'bg-red-950/30 border-red-900/50' 
                    : activeScenario.recommendation.includes('Caution')
                    ? 'bg-yellow-950/30 border-yellow-900/50'
                    : 'bg-blue-950/20 border-blue-900/30'
                 }`}>
                   <h2 className="text-sm font-semibold tracking-wider uppercase flex items-center gap-2 mb-3 text-white">
                     {activeScenario.recommendation.includes('CRITICAL') ? <AlertTriangle className="w-5 h-5 text-red-500" /> : <ShieldCheck className="w-5 h-5 text-blue-400" />}
                     Pilot Directive / Recommendation
                   </h2>
                   <p className="text-base sm:text-lg font-medium leading-relaxed text-white">
                    "{activeScenario.recommendation}"
                   </p>
                 </section>

                 {/* Health Table */}
                 <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg overflow-x-auto">
                   <h2 className="text-sm font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-2 mb-4">
                     <ShieldCheck className="w-4 h-4" /> Component Health Analysis
                   </h2>
                   <table className="w-full text-left text-sm border-collapse">
                     <thead>
                       <tr className="border-b border-slate-800 text-slate-500 font-mono text-xs">
                         <th className="pb-3 pr-4 font-medium">Component</th>
                         <th className="pb-3 px-4 font-medium">Remaining Health</th>
                         <th className="pb-3 px-4 font-medium">Fail Prob (10m)</th>
                         <th className="pb-3 pl-4 font-medium text-right">Risk Level</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-800/50 font-mono text-slate-300">
                       {activeScenario.health.map((h, i) => (
                         <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                           <td className="py-3 pr-4 font-sans text-white">{h.name}</td>
                           <td className="py-3 px-4">
                              <div className="flex items-center gap-3">
                                <div className="w-16 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full rounded-full ${h.risk === 'Red' ? 'bg-red-500' : h.risk === 'Yellow' ? 'bg-yellow-500' : 'bg-green-500'}`}
                                    style={{ width: `${h.health}%` }}
                                  />
                                </div>
                                {h.health}%
                              </div>
                           </td>
                           <td className="py-3 px-4">{h.failProb}%</td>
                           <td className="py-3 pl-4 text-right">
                             <RiskBadge risk={h.risk} />
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </section>

                 {/* Flight Envelope Table */}
                 <section className="bg-slate-900 border border-slate-800 rounded-xl p-5 shadow-lg overflow-x-auto">
                   <h2 className="text-sm font-semibold text-slate-400 tracking-wider uppercase flex items-center gap-2 mb-4">
                     <Wind className="w-4 h-4" /> Recalculated Flight Envelope
                   </h2>
                   <table className="w-full text-left text-sm border-collapse">
                     <thead>
                       <tr className="border-b border-slate-800 text-slate-500 font-mono text-xs">
                         <th className="pb-3 pr-4 font-medium">Parameter</th>
                         <th className="pb-3 px-4 font-medium">Original Limit</th>
                         <th className="pb-3 pl-4 font-medium">Recalculated Limit</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-800/50 font-mono text-slate-300">
                       <tr className="hover:bg-slate-800/20 transition-colors">
                         <td className="py-3 pr-4 font-sans text-white">Max speed (Vmax)</td>
                         <td className="py-3 px-4">{activeScenario.envelope.vmaxCurrent}</td>
                         <td className={`py-3 pl-4 font-semibold ${activeScenario.envelope.vmaxCurrent !== activeScenario.envelope.vmaxNew ? 'text-yellow-400' : 'text-green-400'}`}>{activeScenario.envelope.vmaxNew}</td>
                       </tr>
                       <tr className="hover:bg-slate-800/20 transition-colors">
                         <td className="py-3 pr-4 font-sans text-white">Max load factor (g max)</td>
                         <td className="py-3 px-4">{activeScenario.envelope.gmaxCurrent}</td>
                         <td className={`py-3 pl-4 font-semibold ${activeScenario.envelope.gmaxCurrent !== activeScenario.envelope.gmaxNew ? 'text-yellow-400' : 'text-green-400'}`}>{activeScenario.envelope.gmaxNew}</td>
                       </tr>
                       <tr className="hover:bg-slate-800/20 transition-colors">
                         <td className="py-3 pr-4 font-sans text-white">Max altitude (ceiling)</td>
                         <td className="py-3 px-4">{activeScenario.envelope.ceilingCurrent}</td>
                         <td className={`py-3 pl-4 font-semibold ${activeScenario.envelope.ceilingCurrent !== activeScenario.envelope.ceilingNew ? 'text-yellow-400' : 'text-green-400'}`}>{activeScenario.envelope.ceilingNew}</td>
                       </tr>
                       <tr className="hover:bg-slate-800/20 transition-colors">
                         <td className="py-3 pr-4 font-sans text-white">Remaining endurance</td>
                         <td className="py-3 px-4">{activeScenario.envelope.enduranceCurrent}</td>
                         <td className={`py-3 pl-4 font-semibold ${activeScenario.envelope.enduranceCurrent !== activeScenario.envelope.enduranceNew ? 'text-orange-400' : 'text-green-400'}`}>{activeScenario.envelope.enduranceNew}</td>
                       </tr>
                     </tbody>
                   </table>
                 </section>

               </div>

             </div>
          ) : (
            // Bonus Section
            <div className="grid gap-6">
              <section className="bg-slate-900 border border-purple-500/30 rounded-xl p-6 md:p-8 shadow-lg shadow-purple-900/10 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-purple-500 to-blue-500 blur-[2px]"></div>
                
                <h2 className="text-xl font-bold tracking-tight text-white mb-6 flex items-center gap-3">
                  <Database className="w-6 h-6 text-purple-400" />
                  Dynamic Environmental & Weight Variables Integration
                </h2>
                
                <p className="text-slate-400 mb-8 max-w-3xl leading-relaxed">
                  Integrating real-time weather and varying aircraft weight adds multiple new dimensions to the DAT system's constraint solver. Here is how the system behavior adapts to those external factors.
                </p>

                <ul className="space-y-6">
                  <li className="flex gap-4">
                    <CloudLightning className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">1. Turbulence-Driven Stress Spikes</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        If heavy turbulence is present, the baseline airframe vibration dynamically increases. To prevent sudden gusts from snapping critically fatigued structural components (like the damaged right wing in Scenario 3), the DAT system would pre-emptively lower the <span className="font-mono text-yellow-400">g-max</span> safety margin further.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Wind className="w-6 h-6 text-cyan-400 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">2. Headwind Range Penalty</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        Strong headwinds dramatically affect the <span className="font-mono text-white">Remaining Endurance</span> table. A damaged aircraft already experiences high drag; combining this with headwinds causes the DAT to trigger an "Immediate return to base" recommendation much sooner, as accessible range shrinks exponentially.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Database className="w-6 h-6 text-green-400 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">3. Inertial Relief from Lower Weight</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        As fuel burns or munitions are expended, the aircraft becomes lighter. This decreases the baseline structural load required to maintain level flight. Consequently, a damaged wing sees a reduction in absolute stress %, potentially allowing the DAT to relax the <span className="font-mono text-white">Vmax</span> limitation slightly as the flight progresses.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <Thermometer className="w-6 h-6 text-orange-400 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">4. Thermal Recovery in Engines</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        Because a lighter aircraft requires less thrust to maintain speed or altitude, the engines run at a lower RPM. In Scenario 2, dropping ordnance would lower the thermal demand on Engine 1, potentially bringing its temperature back from the <span className="text-orange-400 font-mono">890°C</span> warning zone down to nominal parameters.
                      </p>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <AlertCircle className="w-6 h-6 text-red-400 shrink-0 mt-1" />
                    <div>
                      <h4 className="text-white font-semibold mb-1">5. Synergistic Resonant Frequencies</h4>
                      <p className="text-slate-400 text-sm leading-relaxed">
                        A rapidly decreasing weight combined with severe weather turbulence alters the natural resonant frequency of the airframe. The DAT system must predict structural harmonic resonance; if the changing frequency approaches the damaged wing's failure point, the UI would enforce a strict, narrow <span className="font-mono text-orange-400">Flight Speed Band</span> (e.g., maintain exactly 0.60 Mach, no faster, no slower) to avoid fatal harmonic oscillation.
                      </p>
                    </div>
                  </li>
                </ul>

              </section>
            </div>
          )}
        </motion.main>
      </AnimatePresence>
    </div>
  );
}

