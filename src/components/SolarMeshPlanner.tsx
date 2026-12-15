import React, { useState } from 'react';
import { Sun, Cpu, Zap, Battery, Wifi, Radio, ArrowRight, Shield } from 'lucide-react';

export const SolarMeshPlanner: React.FC = () => {
  const [panelWatts, setPanelWatts] = useState<number>(200);
  const [batteryWh, setBatteryWh] = useState<number>(1024);
  const [meshNodes, setMeshNodes] = useState<number>(3);
  const [dailySunHours, setDailySunHours] = useState<number>(4.5);

  // Daily power yield calculation: Panel Watts * Sun Hours * 0.85 efficiency
  const dailyYieldWh = Math.round(panelWatts * dailySunHours * 0.85);
  const daysOfAutonomy = (batteryWh / 600).toFixed(1); // assuming 600Wh daily load for comms & lights

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Section Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 dark:bg-amber-400/10 flex items-center justify-center text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <Sun className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Solar Power & 5G/LoRa Mesh Communication Kit
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Off-grid electrical generation paired with decentralized Meshtastic mesh nodes for resilient communications without cellular towers.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Solar Calculator */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Solar Charging & Power Station Sizing
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Solar Panel Array: <span className="text-amber-600 dark:text-amber-400 font-mono font-bold">{panelWatts}W</span>
              </label>
              <input
                type="range"
                min="50"
                max="600"
                step="50"
                value={panelWatts}
                onChange={(e) => setPanelWatts(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>50W (Portable)</span>
                <span>200W (Standard)</span>
                <span>600W (Homestead)</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                LiFePO4 Power Station Capacity: <span className="text-amber-600 dark:text-amber-400 font-mono font-bold">{batteryWh}Wh</span>
              </label>
              <input
                type="range"
                min="256"
                max="3000"
                step="256"
                value={batteryWh}
                onChange={(e) => setBatteryWh(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-400 mt-1">
                <span>256Wh</span>
                <span>1024Wh</span>
                <span>3000Wh+</span>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Average Daily Sunlight Hours: <span className="text-amber-600 dark:text-amber-400 font-mono font-bold">{dailySunHours} hrs</span>
              </label>
              <input
                type="range"
                min="2"
                max="8"
                step="0.5"
                value={dailySunHours}
                onChange={(e) => setDailySunHours(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Power Metrics & Yield</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Est. Daily Generation</span>
                <p className="text-xl font-mono font-bold text-slate-900 dark:text-white">{dailyYieldWh.toLocaleString()} Wh / day</p>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Comms Autonomy Buffer</span>
                <p className="text-xl font-mono font-bold text-amber-600 dark:text-amber-400">{daysOfAutonomy} Days</p>
              </div>
            </div>
          </div>
        </div>

        {/* 5G / LoRa Mesh Communications */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-2">
            <Radio className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Solar 5G & LoRa Mesh Network Setup
            </h2>
          </div>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            When cellular towers fail during grid outages or severe winter storms, decentralized LoRa mesh radios (such as Heltec V3 or RAK4631 Meshtastic nodes) paired with solar panels allow encrypted text messaging and GPS location sharing across neighborhoods without subscription fees.
          </p>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Mesh Node Count: <span className="text-amber-600 dark:text-amber-400 font-mono font-bold">{meshNodes} Nodes</span>
              </label>
              <input
                type="range"
                min="1"
                max="8"
                step="1"
                value={meshNodes}
                onChange={(e) => setMeshNodes(Number(e.target.value))}
                className="w-full accent-amber-500 cursor-pointer"
              />
            </div>

            <div className="space-y-2.5">
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong className="block text-slate-900 dark:text-white font-semibold">1x Base Station Repeater (Solar Powered)</strong>
                  <span className="text-slate-500 dark:text-slate-400">Mounted on roof/mast with 5W solar panel & 18650 battery backup</span>
                </div>
                <span className="font-mono font-bold text-amber-600 dark:text-amber-400">$140</span>
              </div>
              <div className="p-3.5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <strong className="block text-slate-900 dark:text-white font-semibold">{meshNodes - 1 > 0 ? meshNodes - 1 : 0}x Handheld EDC Nodes (Heltec V3)</strong>
                  <span className="text-slate-500 dark:text-slate-400">Paired via Bluetooth to smartphones for off-grid maps & chat</span>
                </div>
                <span className="font-mono font-bold text-amber-600 dark:text-amber-400">${(Math.max(0, meshNodes - 1) * 45)}</span>
              </div>
            </div>
          </div>

          <div className="p-4 bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-2xl text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong className="block text-amber-800 dark:text-amber-300 mb-1">Pro Tip for 5G Bridge:</strong>
            Use offline maps (ATAK / Offline Maps app) downloaded onto your smartphone paired with Meshtastic channels to maintain GPS navigation and encrypted group coordination when cellular 5G is down.
          </div>
        </div>
      </div>
    </div>
  );
};
