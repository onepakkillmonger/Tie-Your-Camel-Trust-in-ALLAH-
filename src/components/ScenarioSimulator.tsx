import React, { useState } from 'react';
import { SlidersHorizontal, ShieldAlert, CheckCircle2, AlertTriangle, RefreshCw, Zap, Droplets, Radio } from 'lucide-react';

export const ScenarioSimulator: React.FC = () => {
  const [selectedScenario, setSelectedScenario] = useState<'blizzard' | 'summer' | 'cyber'>('blizzard');
  const [step, setStep] = useState<number>(1);
  const [choices, setChoices] = useState<string[]>([]);
  const [completed, setCompleted] = useState<boolean>(false);

  const scenarios = {
    blizzard: {
      title: "7-Day Winter Blizzard & Grid Blackout",
      description: "A catastrophic ice storm knocks out regional power grids for 7 days. Temperatures drop to -10°F. Roads are impassable.",
      events: [
        {
          prompt: "Day 2: The power grid fails completely. Your home heating drops. What is your immediate thermal & power action?",
          options: [
            { text: "Deploy 200W solar panel and plug in 1024Wh LiFePO4 power station to run electric blanket and LED lighting", score: 3 },
            { text: "Burn furniture in the fireplace without proper ventilation", score: 0 },
            { text: "Bundle in emergency mylar blankets and winter gear inside one sealed room", score: 2 }
          ]
        },
        {
          prompt: "Day 4: Municipal water pipes freeze and rupture. Tap water stops flowing. How do you source hydration?",
          options: [
            { text: "Harvest fresh snow, melt in pots using camp stove, and run through hollow-fiber gravity filter", score: 3 },
            { text: "Eat raw yellow snow from the backyard", score: 0 },
            { text: "Use stored 5-gallon jerry cans and water filtration pump", score: 3 }
          ]
        },
        {
          prompt: "Day 6: Cell towers lose backup power. Local news is offline. How do you check on family across town?",
          options: [
            { text: "Power on Heltec LoRa mesh nodes, connect smartphone via Bluetooth, and broadcast on off-grid Meshtastic channel", score: 3 },
            { text: "Keep shouting out the window hoping someone hears you", score: 0 }
          ]
        }
      ]
    },
    summer: {
      title: "14-Day Heatwave & Water Contamination",
      description: "A severe heatwave hits with 105°F temperatures, rolling blackouts, and boil-water advisories due to municipal pump failure.",
      events: [
        {
          prompt: "Day 3: AC shuts down from rolling brownouts. Indoor temp reaches 98°F. What do you do?",
          options: [
            { text: "Set up solar-powered DC fan, close blackout curtains, and hydrate with electrolytes", score: 3 },
            { text: "Leave windows wide open during peak afternoon heat", score: 1 }
          ]
        },
        {
          prompt: "Day 7: Municipal tap water tests positive for bacterial contamination. What is your filtration protocol?",
          options: [
            { text: "Run water through 0.1-micron ceramic gravity filter followed by UV-C solar sterilizer wand", score: 3 },
            { text: "Drink tap water directly and hope for the best", score: 0 }
          ]
        }
      ]
    },
    cyber: {
      title: "Critical Infrastructure Cyber Blackout",
      description: "Financial networks and cellular 5G data fail simultaneously. ATM machines and credit cards are non-functional.",
      events: [
        {
          prompt: "Day 1: Cash is king and digital banking is offline. How do you prepare?",
          options: [
            { text: "Rely on emergency cash reserve and offline encrypted radio communications", score: 3 },
            { text: "Panic and try to withdraw money from closed bank branches", score: 0 }
          ]
        },
        {
          prompt: "Day 3: Neighborhood security concerns arise. How do you coordinate community safety?",
          options: [
            { text: "Establish check-in schedule using hand-held Meshtastic LoRa radios with neighbors", score: 3 },
            { text: "Isolate completely and ignore all neighbors", score: 1 }
          ]
        }
      ]
    }
  };

  const currentScen = scenarios[selectedScenario];
  const currentEvent = currentScen.events[step - 1];

  const handleChoice = (score: number) => {
    setChoices([...choices, score > 1 ? 'Optimal' : 'Suboptimal']);
    if (step < currentScen.events.length) {
      setStep(step + 1);
    } else {
      setCompleted(true);
    }
  };

  const resetDrill = () => {
    setStep(1);
    setChoices([]);
    setCompleted(false);
  };

  return (
    <div className="space-y-8 animate-fade-in pb-16">
      {/* Section Header */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 dark:bg-amber-400/10 flex items-center justify-center text-amber-600 dark:text-amber-400 border border-amber-500/20">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              Emergency Drill & Scenario Simulator
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Test your kit readiness against real-world grid failures, severe winter blizzards, and off-grid communication blackouts.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pt-2">
          {(Object.keys(scenarios) as Array<keyof typeof scenarios>).map((key) => (
            <button
              key={key}
              onClick={() => {
                setSelectedScenario(key);
                resetDrill();
              }}
              className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all whitespace-nowrap ${
                selectedScenario === key
                  ? 'bg-amber-500 text-slate-950 shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {scenarios[key].title}
            </button>
          ))}
        </div>
      </div>

      {/* Simulator Box */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-sm max-w-3xl mx-auto space-y-6">
        <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
          <span className="text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider">
            Scenario Drill — Phase {step} of {currentScen.events.length}
          </span>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white mt-1">
            {currentScen.title}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            {currentScen.description}
          </p>
        </div>

        {!completed ? (
          <div className="space-y-6">
            <div className="p-5 bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 rounded-2xl">
              <p className="text-sm font-semibold text-slate-900 dark:text-white leading-relaxed">
                {currentEvent.prompt}
              </p>
            </div>

            <div className="space-y-3">
              {currentEvent.options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleChoice(opt.score)}
                  className="w-full text-left p-4 rounded-xl text-xs font-medium bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-amber-500 dark:hover:border-amber-400 hover:bg-amber-50/20 transition-all flex items-center justify-between group"
                >
                  <span>{opt.text}</span>
                  <span className="text-amber-600 dark:text-amber-400 opacity-0 group-hover:opacity-100 font-bold transition-opacity">Select →</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 text-center py-6">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto border border-emerald-500/20">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                Drill Successfully Completed!
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300 max-w-md mx-auto leading-relaxed">
                You navigated the crisis using your tailored SolAris kit strategy. Your solar panels, 5G mesh nodes, and snow purification protocols ensured life safety and sustained operations.
              </p>
            </div>
            <button
              onClick={resetDrill}
              className="px-6 py-2.5 text-xs font-semibold text-white bg-amber-600 hover:bg-amber-500 rounded-xl transition-all shadow-md inline-flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" /> Restart Scenario Drill
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
