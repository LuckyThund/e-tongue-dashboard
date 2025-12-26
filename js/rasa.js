function identifyRasa(d) {
  if (d.ph < 4) return "Sour (Amla)";
  if (d.ph > 8) return "Bitter (Neem / Tulsi)";
  if (d.turbidity > 2) return "Astringent";
  return "Neutral / Unidentified";
}
