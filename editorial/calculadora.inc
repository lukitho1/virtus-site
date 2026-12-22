<div class="calc">
  <div class="calc-note">
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
      <circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.4"/>
    </svg>
    <p><strong>Uso educacional.</strong> Esta ferramenta faz apenas o cálculo matemático de diluição e não substitui orientação médica.</p>
  </div>
  <noscript>Ative o JavaScript para calcular e visualizar as escalas.</noscript>
  <div class="calc-grid">
    <form autocomplete="off" aria-label="Dados da diluição" novalidate>
      <div>
        <label for="cMg">Massa total</label>
        <div class="calc-input">
          <input id="cMg" inputmode="decimal" value="10" aria-label="Massa total em miligramas" required><span>mg</span>
        </div>
        <div class="calc-presets" role="group" aria-label="Atalhos de massa total">
          <button type="button" value="5" aria-pressed="false">5 mg</button>
          <button type="button" value="10" aria-pressed="true">10 mg</button>
          <button type="button" value="20" aria-pressed="false">20 mg</button>
          <button type="button" value="30" aria-pressed="false">30 mg</button>
          <button type="button" value="50" aria-pressed="false">50 mg</button>
          <button type="button" value="100" aria-pressed="false">100 mg</button>
        </div>
      </div>
      <div>
        <label for="cVolume">Volume final da solução</label>
        <div class="calc-input">
          <input id="cVolume" inputmode="decimal" value="2" aria-label="Volume final da solução em mililitros" required><span>mL</span>
        </div>
      </div>
      <div>
        <label for="cSample">Massa da amostra</label>
        <div class="calc-input">
          <input id="cSample" inputmode="decimal" value="500" required>
          <select id="cUnit" aria-label="Unidade da massa da amostra">
            <option value="mcg">mcg</option><option value="mg">mg</option>
          </select>
        </div>
      </div>
      <p class="calc-error" role="alert"></p>
    </form>
    <div class="calc-visual">
      <dl aria-live="polite" aria-atomic="true">
        <div><dt>Concentração</dt><dd><span id="rConc"></span> <small>mg/mL</small></dd></div>
        <div><dt>Volume</dt><dd><span id="rVol"></span> <small>mL</small></dd></div>
        <div><dt>Escala U-100</dt><dd><span id="rUnits"></span> <small>UI</small></dd></div>
      </dl>
      <figure>
        <figcaption>Seringa 100 UI <small>1 mL</small><strong id="mark100"></strong></figcaption>
        <div id="syr100"></div>
      </figure>
      <figure>
        <figcaption>Seringa 50 UI <small>0,5 mL</small><strong id="mark50"></strong></figcaption>
        <div id="syr50"></div>
      </figure>
    </div>
  </div>
  <p class="calc-key">A linha vermelha indica o volume calculado. Na escala U-100, cada unidade representa 0,01 mL. A marcação não mede a atividade biológica da amostra.</p>
  <div class="calc-table" tabindex="0" role="region" aria-label="Tabela de referência rápida">
    <table>
      <caption>Referência rápida</caption>
      <thead><tr><th scope="col">Escala (UI)</th><th scope="col">Volume (mL)</th><th scope="col">Massa (mcg)</th><th scope="col">Massa (mg)</th></tr></thead>
      <tbody id="refBody"></tbody>
    </table>
  </div>
</div>
