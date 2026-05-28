import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const city = request.nextUrl.searchParams.get("city");

  if (!city) {
    return NextResponse.json({ error: "Stadt fehlt" }, { status: 400 });
  }

  const apiKey = process.env.OPENWEATHERMAP_API_KEY;
  if (!apiKey || apiKey === "dein_key_hier") {
    return NextResponse.json(
      { error: "API-Schlüssel nicht konfiguriert" },
      { status: 500 }
    );
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric&lang=de`;

  const res = await fetch(url);
  const data = await res.json();

  if (!res.ok) {
    return NextResponse.json(
      { error: data.message ?? "Fehler beim Abrufen der Wetterdaten" },
      { status: res.status }
    );
  }

  return NextResponse.json({
    city: data.name,
    country: data.sys.country,
    temperature: Math.round(data.main.temp),
    feelsLike: Math.round(data.main.feels_like),
    description: data.weather[0].description,
    icon: data.weather[0].icon,
    humidity: data.main.humidity,
    windSpeed: Math.round(data.wind.speed * 3.6),
  });
}
