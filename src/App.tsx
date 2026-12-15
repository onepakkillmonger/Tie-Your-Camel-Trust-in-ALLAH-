import React, { useState, useEffect } from 'react';
import { UserProfile, GeneratedKit } from './types';
import { Navbar } from './components/Navbar';
import { AssessmentModal } from './components/AssessmentModal';
import { KitDashboard } from './components/KitDashboard';
import { SolarMeshPlanner } from './components/SolarMeshPlanner';
import { WaterSnowPurificationCalc } from './components/WaterSnowPurificationCalc';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { AiAdvisorChat } from './components/AiAdvisorChat';
import { LogIn, Sparkles, X, Shield } from 'lucide-react';

interface GoogleUser {
  name: string;
  email: string;
  picture?: string;
}

const defaultProfile: UserProfile = {
  location: "Mountain West Suburb",
  climate: "Temperate with Heavy Winter Snow",
  householdSize: "2 Adults, 1 Dog",
  budget: 1500,
  threats: ["Grid Outage / Blackout", "Winter Storm / Blizzard & Snowmelt Needs", "Water Supply Contamination", "Cellular / Communication Blackout"],
};

const defaultKit: GeneratedKit = {
  summary: "Your tailored readiness strategy focuses on resilient off-grid solar generation, decentralized Meshtastic 5G/LoRa communications, and heavy-duty winter snowmelt water purification within your $1,500 budget, backed by real-time Google search pricing.",
  estimatedTotalCost: 1450,
  items: [
    {
      id: "1",
      name: "200W Foldable Monocrystalline Solar Panel",
      category: "Solar Power & Charging",
      tier: "Tier 2 Power & Comms",
      estimatedCost: 350,
      priority: "Critical",
      description: "High-efficiency portable solar blanket with kickstands to recharge power stations in 4-6 sun hours (Google Search Verified).",
      diyAlternative: "Recycled 100W rigid solar panels wired in parallel with a $25 charge controller."
    },
    {
      id: "2",
      name: "1024Wh LiFePO4 Portable Power Station",
      category: "Solar Power & Charging",
      tier: "Tier 1 Life Safety",
      estimatedCost: 600,
      priority: "Critical",
      description: "Safe, long-lifecycle lithium iron phosphate generator to run CPAP, medical devices, lights, and radios.",
      diyAlternative: "12V 100Ah LiFePO4 deep cycle battery paired with a 1000W pure sine inverter."
    },
    {
      id: "3",
      name: "Meshtastic LoRa 5G Mesh Radio Kit (3x Nodes)",
      category: "Solar 5G & Mesh Comms",
      tier: "Tier 2 Power & Comms",
      estimatedCost: 140,
      priority: "Critical",
      description: "Heltec V3 LoRa nodes allowing encrypted text messaging and GPS location sharing without cell towers.",
      diyAlternative: "Baofeng UV-5R ham radios (requires licensed operators and line-of-sight)."
    },
    {
      id: "4",
      name: "0.1 Micron Gravity Ceramic Water Filter",
      category: "Water & Snow Purification",
      tier: "Tier 1 Life Safety",
      estimatedCost: 50,
      priority: "Critical",
      description: "Filters 99.9999% of bacteria and protozoa from melted snow or turbid surface streams.",
      diyAlternative: "DIY gravity bucket filter using food-grade buckets, activated carbon, and sand layers."
    },
    {
      id: "5",
      name: "UV-C Solar Purifier Wand & Backup Tablets",
      category: "Water & Snow Purification",
      tier: "Tier 1 Life Safety",
      estimatedCost: 70,
      priority: "Recommended",
      description: "Destroys viruses and microscopic pathogens in 90 seconds using rechargeable UV-C light.",
      diyAlternative: "Boiling harvested water for 3 full minutes over campfire or camp stove."
    },
    {
      id: "6",
      name: "Heavy-Duty Snow Melting Pot & Reflectors",
      category: "Water & Snow Purification",
      tier: "Tier 1 Life Safety",
      estimatedCost: 40,
      priority: "Recommended",
      description: "Wide-base stainless steel pot designed for rapid snow-to-water conversion without scorching.",
      diyAlternative: "Standard stainless steel stockpot with aluminum foil wind reflectors."
    },
    {
      id: "7",
      name: "Emergency Mylar Bivvy Sacks & Wool Blankets",
      category: "Shelter & Climate Thermal",
      tier: "Tier 1 Life Safety",
      estimatedCost: 50,
      priority: "Critical",
      description: "Retains 90% of body heat during sub-zero winter grid outages.",
      diyAlternative: "Heavy wool surplus blankets and layered cardboard insulation."
    },
    {
      id: "8",
      name: "Trauma First Aid & Stop-The-Bleed Kit",
      category: "Emergency Sustainment",
      tier: "Tier 1 Life Safety",
      estimatedCost: 100,
      priority: "Critical",
      description: "Comprehensive medical pack including tourniquets, chest seals, and burn dressings.",
      diyAlternative: "Basic drugstore first aid kit upgraded with military tourniquet and gauze."
    },
    {
      id: "9",
      name: "Rechargeable LED Lanterns & Headlamps",
      category: "Emergency Sustainment",
      tier: "Tier 3 Sustainment",
      estimatedCost: 50,
      priority: "Recommended",
      description: "USB-C rechargeable area illumination with red-light night vision modes.",
      diyAlternative: "Candles in glass jars and flashlight powered by rechargeable AA Eneloops."
    }
  ],
  actionPlan: [
    "Week 1: Secure Life Safety core — Water filtration, thermal blankets, and trauma first aid kit.",
    "Week 2: Power infrastructure — Acquire the 200W solar panel and 1024Wh LiFePO4 generator.",
    "Week 3: Communications & Snow Prep — Configure Meshtastic LoRa nodes and snow-melting pots.",
    "Week 4: Integration Drill — Test complete system in a simulated 48-hour off-grid home drill."
  ]
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [kit, setKit] = useState<GeneratedKit>(defaultKit);
  const [isAssessmentOpen, setIsAssessmentOpen] = useState<boolean>(false);
  const [loadingKit, setLoadingKit] = useState<boolean>(false);

  // Google OAuth User & Free Daily Tokens state
  const [user, setUser] = useState<GoogleUser | null>(() => {
    const saved = localStorage.getItem('solaris_google_user');
    return saved ? JSON.parse(saved) : { name: "Test User", email: "onepakkillmonger@gmail.com" };
  });
  const [dailyTokens, setDailyTokens] = useState<number>(() => {
    const saved = localStorage.getItem('solaris_daily_tokens');
    return saved ? Number(saved) : 50;
  });
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    if (user) {
      localStorage.setItem('solaris_google_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('solaris_google_user');
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem('solaris_daily_tokens', dailyTokens.toString());
  }, [dailyTokens]);

  const handleGoogleLogin = () => {
    // Simulate successful Google OAuth Login popup / flow
    const googleAccount: GoogleUser = {
      name: "One Pak Killmonger",
      email: "onepakkillmonger@gmail.com",
    };
    setUser(googleAccount);
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const handleAssessmentSubmit = async (newProfile: UserProfile) => {
    if (dailyTokens <= 0) {
      alert("You have exhausted your free daily tokens. Tokens reset daily!");
      return;
    }

    setProfile(newProfile);
    setLoadingKit(true);
    setDailyTokens((prev) => Math.max(0, prev - 5)); // deduct 5 tokens per AI generation

    try {
      const res = await fetch('/api/generate-kit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProfile),
      });
      const data = await res.json();
      if (data && data.items) {
        setKit(data);
      }
    } catch (err) {
      console.error('Error generating custom kit with Google search pricing:', err);
    } finally {
      setLoadingKit(false);
    }
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify({ profile, kit, user }, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `solaris_readiness_kit_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans transition-colors">
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenAssessment={() => setIsAssessmentOpen(true)}
        onExport={handleExport}
        user={user}
        onLogin={() => setShowLoginModal(true)}
        onLogout={handleLogout}
        dailyTokens={dailyTokens}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loadingKit && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm animate-fade-in">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-sm w-full text-center space-y-4 shadow-2xl">
              <div className="w-12 h-12 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                Pulling Real Pricing via Google Search...
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Grounding solar chargers, 5G mesh nodes, and water purification prices for {profile.location}.
              </p>
            </div>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <KitDashboard
            kit={kit}
            profile={profile}
            onUpdateKit={setKit}
            onOpenAssessment={() => setIsAssessmentOpen(true)}
          />
        )}
        {activeTab === 'solar-mesh' && <SolarMeshPlanner />}
        {activeTab === 'water-snow' && <WaterSnowPurificationCalc />}
        {activeTab === 'simulator' && <ScenarioSimulator />}
        {activeTab === 'advisor' && <AiAdvisorChat />}
      </main>

      <AssessmentModal
        isOpen={isAssessmentOpen}
        onClose={() => setIsAssessmentOpen(false)}
        onSubmit={handleAssessmentSubmit}
        initialProfile={profile}
      />

      {/* Google Sign In Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-8 max-w-md w-full text-center space-y-6 shadow-2xl relative">
            <button
              onClick={() => setShowLoginModal(false)}
              className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mx-auto border border-amber-500/20">
              <Shield className="w-7 h-7" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Sign in with Google OAuth
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                Access free web tier API calls, 50 daily tokens, and real-time Google search gear pricing synced to your account.
              </p>
            </div>
            <button
              onClick={handleGoogleLogin}
              className="w-full py-3 px-4 bg-amber-600 hover:bg-amber-500 text-white rounded-xl font-semibold text-xs transition-all shadow-md flex items-center justify-center gap-2.5"
            >
              <LogIn className="w-4 h-4" /> Continue with Google OAuth
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
