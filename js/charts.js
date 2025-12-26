const lineChart = new Chart(document.getElementById("lineChart"), {
  type: "line",
  data: {
    labels: [],
    datasets: [
      { label: "pH", data: [], borderColor: "#2563eb" },
      { label: "TDS (ppm/10)", data: [], borderColor: "#16a34a" },
      { label: "Turbidity", data: [], borderColor: "#f97316" },
      { label: "Temp (°C/5)", data: [], borderColor: "#eab308" }
    ]
  }
});

const radarChart = new Chart(document.getElementById("radarChart"), {
  type: "radar",
  data: {
    labels: ["pH", "TDS", "Turbidity", "Temperature"],
    datasets: [{
      label: "Taste Fingerprint",
      data: [0,0,0,0],
      backgroundColor: "rgba(47,143,131,0.3)",
      borderColor: "#2f8f83"
    }]
  }
});
