(() => {
  const root = document.querySelector(".calc");
  if (!root) return;
  const get = id => root.querySelector("#" + id);
  const form = root.querySelector("form");
  const presets = root.querySelectorAll(".calc-presets button");
  const alert = root.querySelector(".calc-error");

  function read(id) {
    const field = get(id);
    const text = field.value.trim().replace(",", ".");
    const number = Number(text);
    const valid = /^(?:\d+\.?\d*|\.\d+)$/.test(text) && text.length <= 15 && number > 0;
    field.setAttribute("aria-invalid", String(!valid));
    return valid ? number : null;
  }

  function format(n) {
    if (n === null) return "N/D";
    const notation = n < 0.00001 || n >= 1e7 ? "scientific" : "standard";
    return n.toLocaleString("pt-BR", { maximumSignificantDigits: 7, notation });
  }

  // A escala começa no bico. Um volume fora do intervalo não recebe marcador.
  function syringe(units, cap) {
    const visible = units !== null && units <= cap;
    const x0 = 96, width = 300, step = cap / 50;
    const at = x0 + (visible ? units / cap * width : 0);
    const reading = units === null ? "N/D" : visible ? format(units) + " UI" : "Acima da escala";
    get("mark" + cap).textContent = reading;
    let ticks = "";
    for (let u = 0; u <= cap; u += step) {
      const x = x0 + width * u / cap;
      const major = u % (step * 10) === 0;
      const length = major ? 12 : u % (step * 5) === 0 ? 8 : 5;
      ticks += `<path d="M${x} 60v-${length}" stroke="currentColor" stroke-opacity="${major ? 1 : .65}"/>`;
      if (major) ticks += `<text x="${x}" y="81" fill="currentColor" text-anchor="middle" font-family="IBM Plex Mono, monospace" font-size="16">${u}</text>`;
    }
    get("syr" + cap).innerHTML = `<svg viewBox="0 0 460 92" role="img" aria-label="Seringa de ${cap} UI, ${reading}">
      <path d="M10 45h52" stroke="currentColor" stroke-width="2"/>
      <path d="M10 45L22 42.5V47.5Z" fill="currentColor"/>
      <rect x="62" y="38" width="22" height="14" rx="2" fill="var(--muted)"/>
      <rect x="84" y="24" width="12" height="42" rx="2" fill="var(--blue)"/>
      <rect x="96" y="30" width="${at - x0}" height="30" fill="var(--mark)" fill-opacity=".24"/>
      <rect x="${at}" y="34" width="8" height="22" rx="1" fill="currentColor"/>
      <rect x="${at + 8}" y="42" width="${432 - at}" height="6" fill="var(--muted)"/>
      <rect x="96" y="30" width="300" height="30" rx="3" fill="none" stroke="currentColor" stroke-opacity=".75" stroke-width="1.5"/>
      ${ticks}
      <rect x="440" y="24" width="8" height="42" rx="2" fill="var(--blue)"/>
      ${visible ? `<path d="M${at} 18V62" stroke="var(--mark)" stroke-width="3"/>
                   <path d="M${at - 7} 10h14l-7 9Z" fill="var(--mark)"/>` : ""}
    </svg>`;
  }

  function reference(concentration, ml, units) {
    if (concentration === null) {
      get("refBody").innerHTML = '<tr><td colspan="4">Informe a massa total e o volume final para ver a tabela.</td></tr>';
      return;
    }
    const steps = [5, 10, 15, 20, 25, 50, 100].filter(n => n / 100 <= ml);
    if (units !== null && units <= 100 && !steps.includes(units)) steps.push(units);
    get("refBody").innerHTML = steps.sort((a, b) => a - b).map(n => {
      const volume = n / 100;
      const mass = volume * concentration;
      return `<tr ${n === units ? ' class="calc-current" aria-current="true"' : ''}>
        <td>${format(n)}</td><td>${format(volume)}</td><td>${format(mass * 1000)}</td><td>${format(mass)}</td>
      </tr>`;
    }).join("") || '<tr><td colspan="4">Informe a massa da amostra para ver a referência deste volume.</td></tr>';
  }

  function calculate() {
    const mg = read("cMg");
    const ml = read("cVolume");
    const sample = read("cSample");
    const sampleMg = sample && sample / (get("cUnit").value === "mcg" ? 1000 : 1);
    for (const button of presets) button.setAttribute("aria-pressed", String(Number(button.value) === mg));
    let warning = "";
    if (!mg || !ml || !sample) warning = "Use números maiores que zero, com ponto ou vírgula decimal e até 15 caracteres.";
    else if (sampleMg > mg) {
      warning = "A massa da amostra não pode superar a massa total.";
      get("cSample").setAttribute("aria-invalid", "true");
    }
    alert.textContent = warning;
    const concentration = mg && ml ? mg / ml : null;
    const volume = warning ? null : sampleMg / concentration;
    // Evita que erros de ponto flutuante excluam os limites exatos de 50 ou 100.
    const units = volume === null ? null : Number((volume * 100).toPrecision(14));
    get("rConc").textContent = format(concentration);
    get("rVol").textContent = format(volume);
    get("rUnits").textContent = format(units);
    syringe(units, 100);
    syringe(units, 50);
    reference(concentration, ml, units);
  }

  for (const button of presets) button.addEventListener("click", () => {
    get("cMg").value = button.value;
    calculate();
  });
  form.addEventListener("input", calculate);
  form.addEventListener("change", calculate);
  form.addEventListener("submit", event => event.preventDefault());
  calculate();
})();
