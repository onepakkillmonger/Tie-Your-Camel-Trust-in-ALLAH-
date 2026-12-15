import React, { useState } from 'react';
import { UserProfile } from '../types';
import { Sun, Shield, Sparkles, MapPin, DollarSign, Users, AlertTriangle, X } from 'lucide-react';

interface AssessmentModalProps {
  isOpen: boolean;
  onClose?: () => void;
  onSubmit: (profile: UserProfile) => void;
  initialProfile: UserProfile;
}

export const AssessmentModal: React.FC<AssessmentModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  initialProfile,
}) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const threatOptions = [
    "Grid Outage / Blackout",
    "Winter Storm / Blizzard & Snowmelt Needs",
    "Water Supply Contamination",
    "Cellular / Communication Blackout",
    "Severe Wildfire Smoke / Air Quality",
    "Economic Instability / Inflation Supply Crunch",
  ];

  const handleThreatToggle = (threat: string) => {
    const exists = profile.threats.includes(threat);
    if (exists) {
      setProfile({ ...profile, threats: profile.threats.filter((t) => t !== threat) });
    } else {
      setProfile({ ...profile, threats: [...profile.threats, threat] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSubmit(profile);
      if (onClose) onClose();
    }, 400);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[90vh] overflow-y-auto">
        {onClose && (
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-amber-500/10 dark:bg-amber-400/10 flex items-center justify-center text-amber-600 dark:text-amber-400 font-bold border border-amber-500/20">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              Tailor Your Resilient Readiness Kit
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Personalized gear within your budget, featuring solar chargers, 5G mesh, and water/snow purification.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Location & Climate */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-amber-500" /> Location / Region
              </label>
              <input
                type="text"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                placeholder="e.g. Mountain West / Suburb"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-500" /> Climate Profile
              </label>
              <select
                value={profile.climate}
                onChange={(e) => setProfile({ ...profile, climate: e.target.value })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              >
                <option value="Temperate with Heavy Winter Snow">Temperate with Heavy Winter Snow</option>
                <option value="Alpine / Mountain Snow & Freezing">Alpine / Mountain Snow & Freezing</option>
                <option value="Arid / Desert High Sun">Arid / Desert High Sun</option>
                <option value="Coastal / Humid Storm Region">Coastal / Humid Storm Region</option>
                <option value="Suburban / Mixed Four Seasons">Suburban / Mixed Four Seasons</option>
              </select>
            </div>
          </div>

          {/* Household & Budget */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-amber-500" /> Household Size & Pets
              </label>
              <input
                type="text"
                value={profile.householdSize}
                onChange={(e) => setProfile({ ...profile, householdSize: e.target.value })}
                placeholder="e.g. 2 Adults, 1 Dog"
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                <DollarSign className="w-3.5 h-3.5 text-amber-500" /> Total Budget ($ USD)
              </label>
              <select
                value={profile.budget}
                onChange={(e) => setProfile({ ...profile, budget: Number(e.target.value) })}
                className="w-full px-3.5 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50"
              >
                <option value={500}>$500 — Essential Budget Tier</option>
                <option value={1500}>$1,500 — Recommended Comprehensive Kit</option>
                <option value={3500}>$3,500 — Advanced Off-Grid Homestead</option>
                <option value={7000}>$7,000+ — Enterprise / Deep Reserve</option>
              </select>
            </div>
          </div>

          {/* Threat Focus */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <AlertTriangle className="w-3.5 h-3.5 text-amber-500" /> Primary Threats & Priorities (Select all that apply)
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {threatOptions.map((threat) => {
                const selected = profile.threats.includes(threat);
                return (
                  <button
                    type="button"
                    key={threat}
                    onClick={() => handleThreatToggle(threat)}
                    className={`px-3.5 py-2.5 rounded-xl text-xs font-medium text-left transition-all border ${
                      selected
                        ? 'bg-amber-500/10 border-amber-500 text-amber-700 dark:text-amber-300 shadow-sm'
                        : 'bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    {threat}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-2 flex justify-end gap-3">
            {onClose && (
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-colors"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2.5 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-500 rounded-xl shadow-md hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-50"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Tailoring with Gemini...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" /> Generate Custom Kit
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
