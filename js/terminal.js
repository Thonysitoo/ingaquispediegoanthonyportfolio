/**
 * Interactive AI-Native Terminal (CLI Agent Showcase)
 */
import { PORTFOLIO_DATA } from './config.js';

const COMMANDS = {
  help: () => `
    <div class="terminal-output">
      <p>Comandos disponibles en la consola de Diego Anthony:</p>
      <ul style="margin-left:1.2rem; margin-top:0.3rem;">
        <li><strong style="color:var(--cyan)">whoami</strong> : Información rápida sobre Diego</li>
        <li><strong style="color:var(--cyan)">projects</strong> : Listar proyectos principales</li>
        <li><strong style="color:var(--cyan)">stack</strong> : Tecnologías y herramientas AI-Native</li>
        <li><strong style="color:var(--cyan)">ai-demo</strong> : Simular ejecución de un Agente con Function Calling</li>
        <li><strong style="color:var(--cyan)">sunat</strong> : Flujo de facturación electrónica implementado</li>
        <li><strong style="color:var(--cyan)">contact</strong> : Métodos de contacto directo (WhatsApp, Email)</li>
        <li><strong style="color:var(--cyan)">clear</strong> : Limpiar la pantalla de la terminal</li>
      </ul>
    </div>
  `,

  whoami: () => `
    <div class="terminal-output">
      <p><strong>${PORTFOLIO_DATA.profile.name}</strong></p>
      <p style="color:var(--text-secondary)">${PORTFOLIO_DATA.profile.role}</p>
      <p>📍 ${PORTFOLIO_DATA.profile.location} | Instituto Continental (6to Ciclo)</p>
      <p>Especializado en arquitecturas web y móviles aceleradas con IA (AI-Native Engineering).</p>
    </div>
  `,

  projects: () => `
    <div class="terminal-output">
      <p>🚀 <strong>Proyectos Destacados de Ingeniería:</strong></p>
      <ol style="margin-left:1.2rem; margin-top:0.4rem;">
        <li><strong>Ecosistema Comercial Omnicanal</strong> (Laravel 12 + Gemini API + NubeFact + Pusher)</li>
        <li><strong>App Móvil Logística & Envíos</strong> (Flutter + BLoC + OpenStreetMap GPS)</li>
        <li><strong>Infraestructura Cisco VLANs</strong> (Segmentación empresarial + Seguridad)</li>
      </ol>
      <p style="margin-top:0.4rem; font-size:0.8rem; color:var(--accent-light);">Tip: Puedes hacer clic en 'Ver Proyectos' en la página para ver las capturas y demo.</p>
    </div>
  `,

  stack: () => `
    <div class="terminal-output">
      <p>⚡ <strong>Stack Tecnológico:</strong></p>
      <p>• <strong>AI-Native:</strong> Claude Code, Cursor, Copilot, Gemini API, Function Calling, Prompt Engineering</p>
      <p>• <strong>Backend & Web:</strong> PHP 8.2+, Laravel 12, REST APIs, Eloquent, MariaDB, MySQL, Tailwind CSS, Alpine.js</p>
      <p>• <strong>Móvil:</strong> Flutter, Dart, BLoC Pattern, GoRouter, Dio, FlutterMap</p>
      <p>• <strong>Cloud & Integraciones:</strong> NubeFact SUNAT, MercadoPago, Izipay, Pusher WebSockets, Firebase FCM</p>
    </div>
  `,

  "ai-demo": () => `
    <div class="terminal-output" style="border-left-color:var(--violet);">
      <p style="color:var(--violet);">🤖 <strong>Iniciando Agente AI con Function Calling...</strong></p>
      <p style="font-family:monospace; font-size:0.82rem; color:#a78bfa;">> [Prompt]: "¿Cuál es el stock disponible del producto SKU-8842 y calcular envío a Huancayo?"</p>
      <p style="font-family:monospace; font-size:0.82rem; color:var(--emerald);">> [Tool Call]: check_inventory_db({ sku: "SKU-8842" }) -> { stock: 24, price: 89.90, warehouse: "Almacén Central" }</p>
      <p style="font-family:monospace; font-size:0.82rem; color:var(--emerald);">> [Tool Call]: calculate_delivery({ dest: "Huancayo", weight_kg: 1.2 }) -> { cost: 12.00, eta_hours: 24 }</p>
      <p style="margin-top:0.4rem;">> <strong>Respuesta del Modelo:</strong> Tenemos 24 unidades en Almacén Central a S/ 89.90. El costo de envío a Huancayo es de S/ 12.00 con entrega en 24 horas.</p>
    </div>
  `,

  sunat: () => `
    <div class="terminal-output">
      <p>🧾 <strong>Flujo Transaccional Automatizado con NubeFact (SUNAT):</strong></p>
      <p>1. Validación de orden y pago en pasarela (MercadoPago / Izipay).</p>
      <p>2. Envío de JSON firmado con RUC/DNI, IGV desglosado y tipo de comprobante (Boleta / Factura).</p>
      <p>3. Recepción instantánea del archivo CDR (Constancia de Recepción) y generación de PDF/XML con código QR y Hash.</p>
    </div>
  `,

  contact: () => `
    <div class="terminal-output">
      <p>📫 <strong>Canales de Contacto Directo:</strong></p>
      <p>• Email: <a href="mailto:${PORTFOLIO_DATA.profile.email}" style="color:var(--cyan);">${PORTFOLIO_DATA.profile.email}</a></p>
      <p>• WhatsApp: <a href="${PORTFOLIO_DATA.profile.whatsappUrl}" target="_blank" style="color:var(--emerald);">${PORTFOLIO_DATA.profile.phoneFormatted}</a></p>
      <p>• LinkedIn: <a href="${PORTFOLIO_DATA.profile.linkedin}" target="_blank" style="color:var(--accent-light);">/in/diego-anthony-inga-quispe</a></p>
      <p>• GitHub: <a href="${PORTFOLIO_DATA.profile.github}" target="_blank" style="color:var(--violet);">@${PORTFOLIO_DATA.profile.githubUser}</a></p>
    </div>
  `
};

export function initTerminal() {
  const terminalBody = document.getElementById('terminalBody');
  const terminalInput = document.getElementById('terminalInput');
  const chips = document.querySelectorAll('.terminal-chip');

  if (!terminalBody || !terminalInput) return;

  function runCommand(cmdText) {
    const raw = cmdText.trim().toLowerCase();
    if (!raw) return;

    if (raw === 'clear') {
      terminalBody.innerHTML = '';
      return;
    }

    // Append Command Row
    const cmdRow = document.createElement('div');
    cmdRow.className = 'terminal-line';
    cmdRow.innerHTML = `<span class="terminal-prompt">diego@ai-agent:~$</span> <span class="terminal-cmd">${escapeHtml(cmdText)}</span>`;
    terminalBody.appendChild(cmdRow);

    // Run Command or default
    const outputHtml = COMMANDS[raw]
      ? COMMANDS[raw]()
      : `<div class="terminal-output" style="color:var(--rose);">Comando no reconocido: "${escapeHtml(cmdText)}". Escribe <strong style="color:var(--cyan)">help</strong> para ver la lista de comandos disponibles.</div>`;

    const outElem = document.createElement('div');
    outElem.innerHTML = outputHtml;
    terminalBody.appendChild(outElem);

    // Scroll to bottom
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  terminalInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = terminalInput.value;
      terminalInput.value = '';
      runCommand(val);
    }
  });

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const cmd = chip.dataset.cmd;
      if (cmd) runCommand(cmd);
    });
  });
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}
