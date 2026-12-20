
import { useState } from "react";
import {
  GitBranch,
  Sparkles,
  ArrowRight,
  RotateCcw,
  X
} from "lucide-react";

import ButterflyGraph from "./components/ButterflyGraph";
import { scenarios } from "./data/scenarios";
import {
  generateScenario,
  expandScenario
} from "./lib/simulation";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [simulation, setSimulation] = useState(null);
  const [selected, setSelected] = useState(null);
  const [expanded, setExpanded] = useState([]);

  function runSimulation(value) {
    if (!value.trim()) return;

    setSimulation(generateScenario(value));
    setPrompt(value);
    setSelected(null);
    setExpanded([]);
  }

  
function expandNode() {
  if (!selected || expanded.includes(selected.id)) return;

  const children = expandScenario(selected);

  if (!children.length) return;
  const newNodes = [];
  const newEdges = [];

  function addBranch(parent, childNodes) {
    childNodes.forEach(child => {
      newNodes.push(child);

      newEdges.push({
        id: `edge-${parent.id}-${child.id}`,
        source: parent.id,
        target: child.id
      });

      if (child.children?.length) {
        addBranch(child, expandScenario(child));
      }
    });
  }

  addBranch(selected, children);

  setSimulation(current => ({
    ...current,
    nodes: [...current.nodes, ...newNodes],
    edges: [...current.edges, ...newEdges]
  }));

  setExpanded(old => [...old, selected.id]);
  setSelected(null);
}


  return (
    <main className="min-h-screen bg-[#0B0B14] text-white">

      <header className="h-16 px-6 border-b border-white/10 flex items-center justify-between">
        <div className="flex gap-3 items-center">
          <GitBranch className="text-violet-400" />
          <span className="font-bold tracking-widest">
            BUTTERFLY
          </span>
        </div>

        <span className="text-xs text-gray-500">
          EXPLORE POSSIBLE FUTURES
        </span>
      </header>

      {!simulation ? (
        <section className="max-w-4xl mx-auto px-6 py-24">

          <div className="text-center">
            <p className="text-violet-400 tracking-widest text-sm">
              ONE SMALL CHANGE. INFINITE POSSIBLE WORLDS.
            </p>

            <h1 className="text-6xl font-bold mt-5">
              What if<span className="text-violet-400">...</span>
            </h1>

            <p className="text-gray-400 mt-5">
              Explore how one tiny change could reshape everything.
            </p>
          </div>

          <div className="mt-12 flex gap-3 bg-[#191927] border border-white/10 rounded-2xl p-3">
            <input
              value={prompt}
              onChange={e => setPrompt(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter") runSimulation(prompt);
              }}
              placeholder="What if everyone stopped using smartphones?"
              className="flex-1 bg-transparent outline-none px-3"
            />

            <button
              onClick={() => runSimulation(prompt)}
              className="bg-violet-600 hover:bg-violet-500 rounded-xl px-5 py-3 flex gap-2 items-center"
            >
              Simulate <ArrowRight size={17} />
            </button>
          </div>

          <div className="mt-10">
            <p className="text-gray-500 text-sm mb-4">
              TRY A SCENARIO
            </p>

            <div className="flex flex-wrap gap-3">
              {scenarios.map(item => (
                <button
                  key={item.title}
                  onClick={() => runSimulation(item.prompt)}
                  className="border border-white/10 rounded-full px-4 py-2 text-sm hover:border-violet-400"
                >
                  {item.title}
                </button>
              ))}
            </div>
          </div>

        </section>
      ) : (

        <section className="h-[calc(100vh-64px)] flex flex-col">

          <div className="p-4 border-b border-white/10 flex justify-between items-center">
            <div>
              <p className="text-violet-400 text-xs">
                CURRENT SIMULATION
              </p>
              <h2 className="font-semibold mt-1">{prompt}</h2>
            </div>

            <button
              onClick={() => {
                setSimulation(null);
                setSelected(null);
              }}
              className="flex gap-2 text-gray-400"
            >
              <RotateCcw size={16} /> New simulation
            </button>
          </div>

          <div className="flex flex-1 min-h-0">

            <div className="flex-1 min-w-0">
              <ButterflyGraph
                initialNodes={simulation.nodes}
                initialEdges={simulation.edges}
                onSelect={setSelected}
              />
            </div>

            {selected && (
              <aside className="w-80 bg-[#151521] border-l border-white/10 p-6 overflow-y-auto">

                <div className="flex justify-between">
                  <span className="text-violet-400 text-xs">
                    CONSEQUENCE DETAILS
                  </span>
                  <button onClick={() => setSelected(null)}>
                    <X size={18} />
                  </button>
                </div>

                <h3 className="text-xl font-bold mt-6">
                  {selected.title}
                </h3>

                <p className="text-gray-400 text-sm mt-4 leading-7">
                  {selected.description}
                </p>

                <div className="text-sm mt-6 space-y-3">
                  <p>Category: {selected.category}</p>
                  <p>Time: {selected.time}</p>
                </div>

                <button
                  onClick={expandNode}
                  disabled={
                    expanded.includes(selected.id) ||
                    !selected.children?.length
                  }
                  className="w-full mt-8 bg-violet-600 disabled:opacity-40 rounded-xl p-3 flex gap-2 justify-center items-center"
                >
                  <Sparkles size={17} />
                  Explore consequences
                </button>

              </aside>
            )}

          </div>
        </section>
      )}

    </main>
  );
}
