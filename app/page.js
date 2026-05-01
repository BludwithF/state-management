"use client";
import { useState, useReducer } from "react";

// ── 1. Event Handling ─────────────────────────────────────────
function EventHandlingDemo() {
  const [event, setEvent] = useState("(belum ada)");

  return (
    <section className="border rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-bold text-blue-600">1. Event Handling</h2>
      <p className="text-sm text-gray-500">
        Event = sesuatu yang terjadi di halaman (klik, ketik, hover, dll).
        React menangkapnya lewat prop seperti <code>onClick</code>, <code>onChange</code>.
      </p>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setEvent("onClick — tombol diklik")}
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Klik
        </button>
        <input
          onChange={(a) => setEvent(`onChange — mengetik: "${a.target.value}"`)}
          placeholder="Ketik sesuatu..."
          className="border px-3 py-2 rounded text-sm"
        />
      </div>

      <div className="bg-gray-100 rounded-lg p-3 text-sm">
        <span className="text-gray-400">Event terakhir: </span>
        <span className="font-mono text-blue-700">{event}</span>
      </div>
    </section>
  );
}

// ── 2. useState ───────────────────────────────────────────────
function UseStateDemo() {
  const [angka, setAngka] = useState(0);

  return (
    <section className="border rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-bold text-purple-600">2. useState</h2>
      <p className="text-sm text-gray-500">
        <code>useState</code> menyimpan data di dalam komponen. Setiap kali
        state berubah, React otomatis merender ulang tampilan.
      </p>

      <div className="flex items-center gap-3">
        <button
          onClick={() => setAngka(angka - 1)}
          className="px-4 py-2 bg-red-400 text-white rounded text-lg"
        >
          −
        </button>
        <button
          onClick={() => setAngka(angka + 1)}
          className="px-4 py-2 bg-green-500 text-white rounded text-lg"
        >
          +
        </button>
        <button
          onClick={() => setAngka(0)}
          className="px-4 py-2 bg-gray-400 text-white rounded text-sm"
        >
          Reset
        </button>
      </div>

      <div className="bg-gray-100 rounded-lg p-3 text-sm">
        <span className="text-gray-400">State saat ini: </span>
        <span className="font-mono text-purple-700">angka = {angka}</span>
      </div>
    </section>
  );
}

// ── 3. useReducer ─────────────────────────────────────────────
function reducer(state, action) {
  switch (action.type) {
    case "TAMBAH":   return { angka: state.angka + 1 };
    case "KURANG":   return { angka: state.angka - 1 };
    case "RESET":    return { angka: 0 };
    default:         return state;
  }
}

function UseReducerDemo() {
  const [state, dispatch] = useReducer(reducer, { angka: 0 });
  const [lastAction, setLastAction] = useState("(belum ada)");

  function kirim(action) {
    setLastAction(action.type);
    dispatch(action);
  }

  return (
    <section className="border rounded-xl p-6 space-y-4">
      <h2 className="text-lg font-bold text-orange-600">3. useReducer</h2>
      <p className="text-sm text-gray-500">
        <code>useReducer</code> mirip useState, tapi perubahan state diatur
        lewat <strong>action</strong> → <strong>reducer</strong>. Cocok saat
        logika update mulai kompleks.
      </p>

      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => kirim({ type: "TAMBAH" })}
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          TAMBAH
        </button>
        <button
          onClick={() => kirim({ type: "KURANG" })}
          className="px-4 py-2 bg-red-400 text-white rounded"
        >
          KURANG
        </button>
        <button
          onClick={() => kirim({ type: "RESET" })}
          className="px-4 py-2 bg-gray-400 text-white rounded"
        >
          RESET
        </button>
      </div>

      <div className="bg-gray-100 rounded-lg p-3 text-sm space-y-1">
        <div>
          <span className="text-gray-400">Action dikirim: </span>
          <span className="font-mono text-orange-600">dispatch({"{"}type: "{lastAction}"{"}"})</span>
        </div>
        <div>
          <span className="text-gray-400">State saat ini: </span>
          <span className="font-mono text-orange-700">angka = {state.angka}</span>
        </div>
      </div>
    </section>
  );
}

// ── Halaman Utama ─────────────────────────────────────────────
export default function Home() {
  return (
    <main className="max-w-xl mx-auto px-4 py-10 space-y-6">
      <div>
        <h1 className="text-2xl font-bold">State Management React</h1>
        <p className="text-gray-500 text-sm mt-1">
          Event Handling · useState · useReducer
        </p>
      </div>

      <EventHandlingDemo />
      <UseStateDemo />
      <UseReducerDemo />
    </main>
  );
}
