function setStatus(ok) {
  const s = document.getElementById("status");
  s.className = "status " + (ok ? "connected" : "disconnected");
  s.innerText = ok ? "● Connected" : "● Disconnected";
}

setInterval(() => {
  fetch(ESP32_DATA_URL)
    .then(r => r.json())
    .then(d => {
      setStatus(true);

      ph.innerText = d.ph.toFixed(2);
      tds.innerText = d.tds;
      turb.innerText = d.turbidity;
      temp.innerText = d.temp;

      const t = new Date().toLocaleTimeString();
      lineChart.data.labels.push(t);
      lineChart.data.datasets[0].data.push(d.ph);
      lineChart.data.datasets[1].data.push(d.tds / 10);
      lineChart.data.datasets[2].data.push(d.turbidity);
      lineChart.data.datasets[3].data.push(d.temp / 5);

      if (lineChart.data.labels.length > 12) {
        lineChart.data.labels.shift();
        lineChart.data.datasets.forEach(ds => ds.data.shift());
      }

      lineChart.update();

      radarChart.data.datasets[0].data = [
        d.ph / 14,
        d.tds / 100,
        d.turbidity / 5,
        d.temp / 50
      ];
      radarChart.update();

      rasa.innerText = identifyRasa(d);
    })
    .catch(() => setStatus(false));
}, FETCH_INTERVAL);
