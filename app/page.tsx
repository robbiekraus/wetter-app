"use client";

import { useState, FormEvent } from "react";
import Image from "next/image";

interface WeatherData {
  city: string;
  country: string;
  temperature: number;
  feelsLike: number;
  description: string;
  icon: string;
  humidity: number;
  windSpeed: number;
}

export default function Home() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError(null);
    setWeather(null);

    try {
      const res = await fetch(`/api/weather?city=${encodeURIComponent(city.trim())}`);
      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Unbekannter Fehler");
      } else {
        setWeather(data);
      }
    } catch {
      setError("Netzwerkfehler – bitte versuche es erneut.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-sky-400 to-blue-700 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <h1 className="text-3xl font-bold text-white text-center mb-8 drop-shadow">
          Wetter-App
        </h1>

        <form onSubmit={handleSubmit} className="flex gap-2 mb-6">
          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Stadt eingeben..."
            className="flex-1 rounded-xl px-4 py-3 text-gray-800 bg-white/90 backdrop-blur focus:outline-none focus:ring-2 focus:ring-white placeholder-gray-400"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-white/20 hover:bg-white/30 disabled:opacity-50 text-white font-semibold px-5 py-3 rounded-xl backdrop-blur transition"
          >
            {loading ? "..." : "Suchen"}
          </button>
        </form>

        {error && (
          <div className="bg-red-500/80 text-white text-center rounded-xl px-4 py-3 mb-4 backdrop-blur">
            {error}
          </div>
        )}

        {weather && (
          <div className="bg-white/20 backdrop-blur rounded-2xl p-6 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-2xl font-bold">
                  {weather.city}, {weather.country}
                </h2>
                <p className="capitalize text-white/80">{weather.description}</p>
              </div>
              <Image
                src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                alt={weather.description}
                width={80}
                height={80}
              />
            </div>

            <div className="text-6xl font-thin mb-6">{weather.temperature}°C</div>

            <div className="grid grid-cols-3 gap-3 text-center text-sm">
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-white/60 mb-1">Gefühlt</p>
                <p className="font-semibold">{weather.feelsLike}°C</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-white/60 mb-1">Luftfeuchte</p>
                <p className="font-semibold">{weather.humidity}%</p>
              </div>
              <div className="bg-white/10 rounded-xl p-3">
                <p className="text-white/60 mb-1">Wind</p>
                <p className="font-semibold">{weather.windSpeed} km/h</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
