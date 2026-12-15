import React, { useState } from 'react';
import { GeneratedKit, KitItem, UserProfile } from '../types';
import { Sun, CheckCircle2, Circle, Wrench, ShieldCheck, DollarSign, Layers, Filter, CheckSquare, Sparkles } from 'lucide-react';

interface KitDashboardProps {
  kit: GeneratedKit;
  profile: UserProfile;
  onUpdateKit: (updatedKit: GeneratedKit) => void;
  onOpenAssessment: () => void;
}

export const KitDashboard: React.FC<KitDashboardProps> = ({
  kit,
  profile,
  onUpdateKit,
  onOpenAssessment,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedTier, setSelectedTier] = useState<string>('All');
  const [showDiy, setShowDiy] = useState<Record<string, boolean>>({});

  const categories = ['All', 'Solar Power & Charging', 'Solar 5G & Mesh Comms', 'Water & Snow Purification', 'Shelter & Climate Thermal', 'Emergency Sustainment'];
  const tiers = ['All', 'Tier 1 Life Safety', 'Tier 2 Power & Comms', 'Tier 3 Sustainment'];

  const toggleAcquired = (itemId: string) => {
    const updatedItems = kit.items.map((item) =>
      item.id === itemId ? { ...item, acquired: !item.acquired } : item
    );
    onUpdateKit({ ...kit, items: updatedItems });
  };

  const toggleDiyView = (itemId: string) => {
    setShowDiy((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const filteredItems = kit.items.filter((item) => {
    const matchCat = selectedCategory === 'All' || item.category.toLowerCase().includes(selectedCategory.toLowerCase()) || selectedCategory.toLowerCase().includes(item.category.toLowerCase());
    const matchTier = selectedTier === 'All' || item.tier === selectedTier;
    return matchCat && matchTier;
  });

  const acquiredCount = kit.items.filter((i) => i.acquired).length;
  const totalItems = kit.items.length;
  const acquiredCost = kit.items.filter((i) => i.acquired).reduce((sum, i) => sum + i.estimatedCost, 0);
  const totalEstimatedCost = kit.items.reduce((sum, i) => sum + i.estimatedCost, 0);
  const budgetRatio = Math.min(100, Math.round((totalEstimatedCost / profile.budget) * 100));

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Hero / Summary Banner */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-6 sm:p-8 text-white shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 text-xs font-semibold rounded-md bg-amber-500/20 text-amber-400 border border-amber-500/30">
                Tailored for {profile.location} ({profile.climate})
              </span>
              <span className="text-xs text-slate-400">
                · Household: {profile.householdSize}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Your Personalized Off-Grid Readiness Kit
            </h1>
            <p className="text-sm text-slate-300 leading-relaxed">
              {kit.summary}
            </p>
          </div>

          <div className="bg-slate-800/80 backdrop-blur-md border border-slate-700/80 rounded-2xl p-5 shrink-0 space-y-3 min-w-[260px]">
            <div className="flex items-center justify-between text-xs text-slate-300 font-medium">
              <span>Budget Target: ${profile.budget.toLocaleString()}</span>
              <span className={totalEstimatedCost > profile.budget ? 'text-amber-400 font-bold' : 'text-emerald-400 font-bold'}>
                Est. Total: ${totalEstimatedCost.toLocaleString()}
              </span>
            </div>
            <div className="w-full bg-slate-700 h-2.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  totalEstimatedCost > profile.budget ? 'bg-amber-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${budgetRatio}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-700/60">
              <span>Acquired: {acquiredCount} / {totalItems} items</span>
              <span className="text-amber-400 font-semibold">${acquiredCost.toLocaleString()} acquired</span>
            </div>
            <button
              onClick={onOpenAssessment}
              className="w-full mt-2 py-2 text-xs font-semibold text-slate-900 bg-amber-400 hover:bg-amber-300 rounded-lg transition-colors flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" /> Adjust Profile & Budget
            </button>
          </div>
        </div>
      </div>

      {/* Action Plan Strip */}
      {kit.actionPlan && kit.actionPlan.length > 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-500" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              4-Week Acquisition & Deployment Roadmap
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {kit.actionPlan.map((step, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/60 rounded-xl p-4 space-y-2">
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400">
                  Week {idx + 1}
                </span>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {step}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider shrink-0 flex items-center gap-1">
            <Filter className="w-3.5 h-3.5" /> Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider shrink-0">Tier:</span>
          {tiers.map((tier) => (
            <button
              key={tier}
              onClick={() => setSelectedTier(tier)}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 ${
                selectedTier === tier
                  ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-semibold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {tier}
            </button>
          ))}
        </div>
      </div>

      {/* Itemized Kit Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => {
          const isAcquired = !!item.acquired;
          const hasDiy = !!item.diyAlternative;
          const showDiyBox = !!showDiy[item.id];

          return (
            <div
              key={item.id}
              className={`bg-white dark:bg-slate-900 border rounded-2xl p-5 shadow-sm flex flex-col justify-between transition-all ${
                isAcquired
                  ? 'border-emerald-500/50 bg-emerald-50/20 dark:bg-emerald-950/10'
                  : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-1">
                      <span>{item.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-amber-600 dark:text-amber-400">{item.tier}</span>
                    </div>
                    <h3 className={`text-base font-bold ${isAcquired ? 'line-through text-slate-400 dark:text-slate-500' : 'text-slate-900 dark:text-white'}`}>
                      {item.name}
                    </h3>
                  </div>
                  <button
                    onClick={() => toggleAcquired(item.id)}
                    className="p-1.5 text-slate-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors shrink-0"
                    title={isAcquired ? 'Mark as needed' : 'Mark as acquired'}
                  >
                    {isAcquired ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 fill-emerald-100 dark:fill-emerald-950" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </button>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {item.description}
                </p>

                {hasDiy && (
                  <div className="pt-2">
                    <button
                      onClick={() => toggleDiyView(item.id)}
                      className="text-xs font-semibold text-amber-600 dark:text-amber-400 hover:underline flex items-center gap-1"
                    >
                      <Wrench className="w-3.5 h-3.5" /> {showDiyBox ? 'Hide DIY Alternative' : 'View DIY / Free Alternative'}
                    </button>
                    {showDiyBox && (
                      <div className="mt-2 p-3 bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/50 rounded-xl text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                        <strong className="block text-amber-800 dark:text-amber-300 mb-1">DIY / Thrift Alternative:</strong>
                        {item.diyAlternative}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs">
                <span className={`px-2.5 py-1 rounded-md font-medium ${
                  item.priority === 'Critical'
                    ? 'bg-rose-50 text-rose-700 dark:bg-rose-950/40 dark:text-rose-300 border border-rose-200 dark:border-rose-900'
                    : item.priority === 'Recommended'
                    ? 'bg-amber-50 text-amber-700 dark:bg-amber-950/40 dark:text-amber-300 border border-amber-200 dark:border-amber-900'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}>
                  {item.priority}
                </span>
                <span className="font-mono font-bold text-slate-900 dark:text-white">
                  ${item.estimatedCost.toLocaleString()}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
