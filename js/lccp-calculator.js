/* ==========================================================================
   VARIOLINE INTERCOOL — lccp-calculator.js
   Interactive Life Cycle Cost Projection (LCCP), CO2e & Export Estimator
   ========================================================================== */

(function () {
  "use strict";

  const PROFILES = {
    cooler: {
      name: "Visi Cooler (SVC-1000SY Class)",
      legacyKwhDay: 6.4,
      variolineKwhDay: 3.65,
      container20: 12,
      container40: 27,
    },
    conservator: {
      name: "Glass-Top Conservator (PPG-26F / R-290)",
      legacyKwhDay: 5.2,
      variolineKwhDay: 2.85,
      container20: 13,
      container40: 27,
    },
    meat: {
      name: "Meat / Dairy Chiller (HMC-2400 Class)",
      legacyKwhDay: 9.8,
      variolineKwhDay: 5.9,
      container20: 4,
      container40: 8,
    },
    freezer: {
      name: "Chest Freezer (3DF-618 / TDF Class)",
      legacyKwhDay: 3.4,
      variolineKwhDay: 1.95,
      container20: 20,
      container40: 42,
    },
  };

  function formatNumber(n) {
    return Math.round(n).toLocaleString("en-US");
  }

  function initLccpCalculator() {
    const unitTypeEl = document.getElementById("calcUnitType");
    if (!unitTypeEl) return;
    const fleetSizeEl = document.getElementById("calcFleetSize");
    const tariffEl = document.getElementById("calcTariff");
    const emdEl = document.getElementById("calcEmd");

    const fleetValEl = document.getElementById("calcFleetVal");
    const tariffValEl = document.getElementById("calcTariffVal");

    const outKwh = document.getElementById("outAnnualKwh");
    const outPkr = document.getElementById("outFiveYearPkr");
    const outCo2 = document.getElementById("outCo2Tons");
    const outContainer = document.getElementById("outContainerLoad");

    function update() {
      const prof = PROFILES[unitTypeEl.value] || PROFILES.cooler;
      const fleet = Number(fleetSizeEl.value) || 25;
      const tariff = Number(tariffEl.value) || 48;
      const emdBonus = emdEl && emdEl.checked ? 0.14 : 0; // Energy Management Device additional 14% night-setback efficiency

      if (fleetValEl) fleetValEl.textContent = `${fleet} units`;
      if (tariffValEl) tariffValEl.textContent = `PKR ${tariff}/kWh`;

      const variolineDaily = prof.variolineKwhDay * (1 - emdBonus);
      const savedKwhPerUnitYear = (prof.legacyKwhDay - variolineDaily) * 365;
      const totalAnnualKwh = savedKwhPerUnitYear * fleet;
      const fiveYearPkr = totalAnnualKwh * tariff * 5;
      // ~0.58 kg CO2 per kWh grid emission factor + R-290 GWP reduction allowance
      const co2Tons = (totalAnnualKwh * 0.58) / 1000;

      const c40 = Math.ceil(fleet / prof.container40);
      const c20 = Math.ceil(fleet / prof.container20);

      if (outKwh) outKwh.textContent = `${formatNumber(totalAnnualKwh)} kWh`;
      if (outPkr) {
        if (fiveYearPkr >= 1_000_000) {
          outPkr.textContent = `PKR ${(fiveYearPkr / 1_000_000).toFixed(2)}M`;
        } else {
          outPkr.textContent = `PKR ${formatNumber(fiveYearPkr)}`;
        }
      }
      if (outCo2) outCo2.textContent = `${co2Tons.toFixed(1)} t`;
      if (outContainer) outContainer.textContent = `${c40} × 40' HC (${c20} × 20')`;
    }

    [unitTypeEl, fleetSizeEl, tariffEl, emdEl].forEach((el) => {
      if (el) el.addEventListener("input", update);
      if (el) el.addEventListener("change", update);
    });

    update();
  }

  document.addEventListener("DOMContentLoaded", initLccpCalculator);
})();
