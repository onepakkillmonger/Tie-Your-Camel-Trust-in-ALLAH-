import React, { useState } from 'react';
import { Droplets, Flame, Snowflake, ShieldCheck, Filter, RefreshCw } from 'lucide-react';

export const WaterSnowPurificationCalc: React.FC = () => {
  const [snowLiters, setSnowLiters] = useState<number>(20);
  const [snowType, setSnowType] = useState<'dry' | 'wet'>('dry');
  const [peopleCount, setPeopleCount] = useState<number>(2);

  // Dry snow ratio ~10:1 (10L snow = 1L water), wet snow ~4:1
  const ratio = snowType === 'dry' ? 10 : 4;
  const resultingWaterLiters = (snowLiters / ratio).toFixed(1);
  const totalWaterNeededDaily = peopleCount * 3; // 3L per person daily
  const daysSupplied = (Number(resultingWaterLiters) / totalWaterNeededDaily).toFixed(1);

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Section Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-cyan-500/10 dark:bg-cyan-400/10 flex items-center justify-center text-cyan-600 dark:text-cyan-400 border border-cyan-500/20">
            <Droplets className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Solar Water & Snow Purification Kit Lab
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Calculate snow-to-water yields, thermal melting energy, and multi-stage gravity & UV-C purification for freezing or grid-down conditions.
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Snow Melting Calculator */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-2">
            <Snowflake className="w-5 h-5 text-cyan-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Snow-to-Water Yield Calculator
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Snow Harvested: <span className="text-cyan-600 dark:text-cyan-400 font-mono font-bold">{snowLiters} Liters</span>
              </label>
              <input
                type="range"
                min="5"
                max="100"
                step="5"
                value={snowLiters}
                onChange={(e) => setSnowLiters(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button
                onClick={() => setSnowType('dry')}
                className={`p-3.5 rounded-xl text-xs font-semibold border text-left transition-all ${
                  snowType === 'dry'
                    ? 'bg-cyan-500/10 border-cyan-500 text-cyan-700 dark:text-cyan-300 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <strong className="block mb-0.5">Dry Powder Snow</strong>
                <span>~10:1 Volume Ratio (Cold/Fresh)</span>
              </button>
              <button
                onClick={() => setSnowType('wet')}
                className={`p-3.5 rounded-xl text-xs font-semibold border text-left transition-all ${
                  snowType === 'wet'
                    ? 'bg-cyan-500/10 border-cyan-500 text-cyan-700 dark:text-cyan-300 shadow-sm'
                    : 'bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                <strong className="block mb-0.5">Wet Pack Snow</strong>
                <span>~4:1 Volume Ratio (Heavier/Older)</span>
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                Household Size: <span className="text-cyan-600 dark:text-cyan-400 font-mono font-bold">{peopleCount} People</span>
              </label>
              <input
                type="range"
                min="1"
                max="8"
                step="1"
                value={peopleCount}
                onChange={(e) => setPeopleCount(Number(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
            </div>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl p-5 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Purified Yield Results</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Resulting Pure Water</span>
                <p className="text-xl font-mono font-bold text-slate-900 dark:text-white">{resultingWaterLiters} Liters</p>
              </div>
              <div>
                <span className="text-xs text-slate-500 dark:text-slate-400">Household Supply</span>
                <p className="text-xl font-mono font-bold text-cyan-600 dark:text-cyan-400">{daysSupplied} Days</p>
              </div>
            </div>
          </div>
        </div>

        {/* Purification Stages & Solar Kit */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-cyan-500" />
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              3-Stage Purification Kit Breakdown
            </h2>
          </div>

          <div className="space-y-3">
            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                <span>Stage 1: Sediment Pre-Filter & Mesh</span>
                <span className="font-mono text-cyan-600 dark:text-cyan-400">$15</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Removes suspended dirt, soot, and debris from harvested snowmelt or turbid streams before fine filtration.
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                <span>Stage 2: Hollow Fiber Gravity Filter (0.1 Micron)</span>
                <span className="font-mono text-cyan-600 dark:text-cyan-400">$45</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Filters 99.99999% of bacteria (salmonella, cholera) and 99.999% of protozoa (giardia, cryptosporidium).
              </p>
            </div>

            <div className="p-4 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-xl space-y-1">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                <span>Stage 3: UV-C Solar Sterilizer & Chlorine Dioxide</span>
                <span className="font-mono text-cyan-600 dark:text-cyan-400">$70</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                Destroys viruses and microscopic pathogens using rechargeable USB-C UV-C light or backup chemical tablets.
              </p>
            </div>
          </div>

          <div className="p-4 bg-cyan-50 dark:bg-cyan-950/20 border border-cyan-200 dark:border-cyan-900/50 rounded-2xl text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong className="block text-cyan-800 dark:text-cyan-300 mb-1">Snow Melting Warning:</strong>
            Never eat raw untreated snow directly in survival scenarios; it lowers core body temperature and may contain airborne soot or pollutants. Always melt and boil or filter.
          </div>
        </div>
      </div>
    </div>
  );
};
