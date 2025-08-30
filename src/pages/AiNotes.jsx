// src/pages/AiNotes.jsx
import React from "react";
import { Link } from "react-router-dom";
import nuLogo from "../assets/logo.png";

export default function AiNotes() {
  return (
    <div className="min-h-screen bg-blue-50 flex flex-col items-center p-6">
      {/* Header */}
      <div className="w-full max-w-4xl bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-2xl shadow-lg p-6 text-center mb-6">
        <div className="flex justify-center mb-3">
          <img src={nuLogo} alt="NU Logo" className="h-14 w-14 rounded-full bg-white p-2" />
        </div>
        <h1 className="text-2xl font-bold mb-2">AI Notes</h1>
        <p className="text-sm opacity-90">📄 Detailed notes generated for you</p>
      </div>

      {/* Notes Card */}
      <div className="w-full max-w-4xl bg-white rounded-2xl shadow-lg p-6 space-y-6">
        {/* Introduction */}
        <section>
          <h2 className="text-xl font-bold mb-2">1. Introduction to Reaction Rates</h2>
          <p>Chemical reactions do not all occur at the same speed; they can be <strong>very fast</strong> or <strong>extremely slow</strong>:</p>
          <ul className="list-disc list-inside mt-2">
            <li><strong>Fast reaction:</strong> Ignition of a gas burner – happens almost instantaneously.</li>
            <li><strong>Slow reaction:</strong> Rusting of iron – occurs over months or years.</li>
          </ul>
          <p className="mt-2"><strong>Definition of Reaction Rate:</strong> The rate of a chemical reaction refers to how fast reactants are converted into products. It quantifies the speed at which reactants decrease or products increase over time.</p>
        </section>

        {/* How Reaction Rates are Measured */}
        <section>
          <h2 className="text-xl font-bold mb-2">2. How Reaction Rates Are Measured</h2>
          <p>The rate of reaction can be determined by monitoring changes in concentration, amount, or volume of reactants or products per unit of time.</p>
          <h3 className="font-semibold mt-2">Two Main Approaches:</h3>
          <ol className="list-decimal list-inside mt-2 space-y-2">
            <li>
              <strong>Rate of Disappearance of Reactants:</strong>
              <p>Measures how quickly the reactants are consumed.</p>
              <p className="bg-gray-100 p-2 rounded text-sm font-mono">
                Rate of disappearance = -Δ[Reactant]/Δt
              </p>
            </li>
            <li>
              <strong>Rate of Appearance of Products:</strong>
              <p>Measures how quickly products are formed.</p>
              <p className="bg-gray-100 p-2 rounded text-sm font-mono">
                Rate of appearance = Δ[Product]/Δt
              </p>
            </li>
          </ol>
        </section>

        {/* Example */}
        <section>
          <h2 className="text-xl font-bold mb-2">3. Example: Reaction Rate Using Moles</h2>
          <p>Consider a hypothetical reaction: Gas A → Gas B</p>

          <h3 className="font-semibold mt-2">Given Data:</h3>
          <table className="w-full text-left border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Parameter</th>
                <th className="border p-2">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Initial moles of A (n_initial)</td>
                <td className="border p-2">10 moles</td>
              </tr>
              <tr>
                <td className="border p-2">Final moles of A (n_final)</td>
                <td className="border p-2">0 moles</td>
              </tr>
              <tr>
                <td className="border p-2">Time interval (Δt)</td>
                <td className="border p-2">10 minutes</td>
              </tr>
            </tbody>
          </table>

          <p className="mt-2">Step 1: Calculate Change in Moles: Δn = n_final - n_initial = 0 - 10 = -10 moles</p>
          <p className="mt-2">Step 2: Rate of Disappearance of A: 1 mole/min</p>
          <p className="mt-2">Step 3: Rate of Appearance of Product B: 1 mole/min</p>
        </section>

        {/* Key Points */}
        <section>
          <h2 className="text-xl font-bold mb-2">4. Key Points to Remember</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>Reaction rates are always positive when expressed as speed of disappearance or appearance.</li>
            <li>Time interval Δt is crucial for accurate measurement.</li>
            <li>Units: mol/L·s or mol/min depending on method.</li>
            <li>Reaction rates can be constant (zero-order) or change over time.</li>
          </ul>
        </section>

        {/* Summary Table */}
        <section>
          <h2 className="text-xl font-bold mb-2">5. Summary Table</h2>
          <table className="w-full text-left border-collapse border border-gray-300">
            <thead>
              <tr className="bg-gray-100">
                <th className="border p-2">Concept</th>
                <th className="border p-2">Formula</th>
                <th className="border p-2">Notes</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">Rate of disappearance</td>
                <td className="border p-2">-Δ[Reactant]/Δt</td>
                <td className="border p-2">Negative ensures positivity</td>
              </tr>
              <tr>
                <td className="border p-2">Rate of appearance</td>
                <td className="border p-2">Δ[Product]/Δt</td>
                <td className="border p-2">Directly positive</td>
              </tr>
              <tr>
                <td className="border p-2">Rate units</td>
                <td className="border p-2">mol/L·s or mol/min</td>
                <td className="border p-2">Depends on method</td>
              </tr>
              <tr>
                <td className="border p-2">Example</td>
                <td className="border p-2">A → B, 10 moles in 10 min</td>
                <td className="border p-2">Rate = 1 mole/min</td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Back button */}
        <div className="pt-4">
          <Link to="/dashboard">
            <button className="w-full bg-red-600 text-white py-2 rounded-lg shadow hover:bg-red-700">
              ⬅ Back to Dashboard
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
