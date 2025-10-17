/* ==============================
   SCRIPT - Repostería (completo) - CON SISTEMA DE PEDIDOS
============================== */

/* --------- ELEMENTOS UI --------- */
const horaActual = document.getElementById("horaActual");
const contadorHoy = document.getElementById("contadorHoy");
const totalHoy = document.getElementById("totalHoy");
const totalMes = document.getElementById("totalMes");
const diaSeleccionado = document.getElementById("diaSeleccionado");
const mesActualLabel = document.getElementById("mesActualLabel");
const historialList = document.getElementById("historialList");
const cancelList = document.getElementById("cancel-list");
const carouselTopDia = document.getElementById("carouselTopDia");
const carouselTopMes = document.getElementById("carouselTopMes");
const calendarEl = document.getElementById("calendar");
const pvFecha = document.getElementById("pv-fecha");
const alertaEl = document.getElementById("alerta");
const ventasHoyCountEl = document.getElementById("ventasHoyCount");
const numeroPedidoInput = document.getElementById("numeroPedido");
const fechaConsultaInput = document.getElementById("fechaConsulta");
const btnBuscarPedidos = document.getElementById("btnBuscarPedidos");
const listaPedidos = document.getElementById("listaPedidos");

/* --------- FECHA VISTA --------- */
let viewDate = new Date(); // controla mes y año mostrados
let añoActual = viewDate.getFullYear();
let mesActual = viewDate.getMonth(); // 0-11
let diaActivo = viewDate.getDate();

/* --------- DATOS (localStorage) --------- */
let ventasData = JSON.parse(localStorage.getItem("ventasData")) || {};

/* --------- LISTA DE PRODUCTOS --------- */
const productos = {
  refrigerados: [
    { nombre: "Fresa grande", precio: 62000 }, { nombre: "Fresa mediana", precio: 52000 }, { nombre: "Fresa pequeña", precio: 32000 },
    { nombre: "Melocotón grande", precio: 68000 }, { nombre: "Melocotón mediana", precio: 52000 }, { nombre: "Melocotón pequeña", precio: 32000 },
    { nombre: "Pasión maracuyá grande", precio: 75000 }, { nombre: "Pasión maracuyá mediana", precio: 54000 }, { nombre: "Pasión maracuyá pequeña", precio: 32000 },
    { nombre: "MiniCake Pasión maracuyá", precio: 18000 }, { nombre: "Isla personal", precio: 12000 }, { nombre: "Isla Milo grande", precio: 58000 },
    { nombre: "Isla Milo mediana", precio: 38000 }, { nombre: "Isla tres leches personal", precio: 12000 }, { nombre: "Isla tres leches grande", precio: 55000 },
    { nombre: "Isla tres leches mediana", precio: 35000 }, { nombre: "Sinfonía Chocolate grande", precio: 70000 }, { nombre: "Sinfonía Chocolate pequeña", precio: 32000 },
    { nombre: "MiniCake Sinfonía Chocolate", precio: 17000 }, { nombre: "Nutella mediana", precio: 60000 }, { nombre: "Nutella grande", precio: 120000 },
    { nombre: "MiniCake Nutella", precio: 18000 }, { nombre: "Frutos del bosque mediana", precio: 64000 }, { nombre: "Frutos del bosque pequeña", precio: 30000 },
    { nombre: "MiniCake frutos del bosque", precio: 17000 }, { nombre: "Nevado FR", precio: 75000 }, { nombre: "MiniCake Nevado FR", precio: 17000 },
    { nombre: "Noche buena", precio: 69000 }, { nombre: "MiniCake Noche buena", precio: 17000 }, { nombre: "Primavera Mora", precio: 60000 },
    { nombre: "MiniCake Primavera Mora", precio: 18000 }, { nombre: "Selva negra mediana", precio: 48000 }, { nombre: "Selva negra grande", precio: 96000 },
    { nombre: "MiniCake Selva N.", precio: 17000 }, { nombre: "Terciopelo rojo pequeña", precio: 32000 }, { nombre: "Terciopelo rojo mediana", precio: 50000 },
    { nombre: "Terciopelo rojo grande", precio: 100000 }, { nombre: "MiniCake Terciopelo R.", precio: 17000 }, { nombre: "Tiramisú", precio: 50000 },
    { nombre: "MiniCake Tiramisú", precio: 17000 }, { nombre: "Baileys pequeña", precio: 32000 }, { nombre: "Baileys mediana", precio: 67000 },
    { nombre: "MiniCake Baileys", precio: 17000 }, { nombre: "Oreo pequeña", precio: 30000 }, { nombre: "Oreo grande", precio: 61000 },
    { nombre: "Zanahoria", precio: 58000 }, { nombre: "Minicake Zanahoria", precio: 17000 }, { nombre: "Cheesecake personal", precio: 16000 },
    { nombre: "Postres personales", precio: 10000 }
  ],
  caseros: [
    { nombre: "Crespa Chocolate", precio: 60000 }, { nombre: "Rockera", precio: 17000 }, { nombre: "Maria Luisa grande", precio: 54000 },
    { nombre: "Maria luisa mediana", precio: 36000 }, { nombre: "Naranja grande", precio: 45000 }, { nombre: "Naranja mediana", precio: 27000 },
    { nombre: "Negra envinada mediana", precio: 48000 }, { nombre: "Negra envinada pequeña", precio: 18000 }, { nombre: "Maria luisa Dietetica", precio: 28000 },
    { nombre: "Vainilla Limon Dietetica", precio: 17000 }
  ],
  accesorios: [
    { nombre: "Vela Volcán", precio: 3000 }, { nombre: "Vela número", precio: 1500 }, { nombre: "Topper", precio: 6000 },
    { nombre: "Tarjeta", precio: 1500 }, { nombre: "Vela Neon", precio: 7000 }, { nombre: "Vela Espiral", precio: 4500 },
    { nombre: "Kit Celebración", precio: 10000 }
  ]
};

/* ---------- HELPERS ---------- */
const $ = id => document.getElementById(id);
function save() { localStorage.setItem("ventasData", JSON.stringify(ventasData)); }
function formatMoney(n){ return Number(n).toLocaleString(); }
function keyFor(dateObj){ return `${dateObj.getFullYear()}-${dateObj.getMonth()+1}-${dateObj.getDate()}`; }
function keyForYMD(y,m,d){ return `${y}-${m+1}-${d}`; }

/* ---------- RENDER: Productos (tarjetas con + / -) ---------- */
function renderProductCards(){
  ["refrigerados","caseros","accesorios"].forEach(cat=>{
    const cont = $(`pv-${cat}`);
    cont.innerHTML = productos[cat].map((p, i)=>`
      <div class="product-card" data-cat="${cat}" data-idx="${i}">
        <div class="product-info">
          <div><strong>${p.nombre}</strong><div style="font-size:.85rem;color:#666">$${formatMoney(p.precio)}</div></div>
        </div>
        <div class="qty-controls">
          <button class="qty-dec">−</button>
          <input type="number" min="0" value="0" class="qty-input" data-nombre="${p.nombre}" data-precio="${p.precio}">
          <button class="qty-inc">+</button>
        </div>
      </div>
    `).join("");
  });

  // listeners para + / -
  document.querySelectorAll(".qty-inc").forEach(btn=>{
    btn.addEventListener("click", e=>{
      const input = e.target.parentElement.querySelector(".qty-input");
      input.value = Number(input.value || 0) + 1;
    });
  });
  document.querySelectorAll(".qty-dec").forEach(btn=>{
    btn.addEventListener("click", e=>{
      const input = e.target.parentElement.querySelector(".qty-input");
      input.value = Math.max(0, Number(input.value || 0) - 1);
    });
  });
}

/* ---------- CALENDARIO CORREGIDO (como calendario real) ---------- */
function renderCalendar(){
  calendarEl.innerHTML = "";
  
  const firstDay = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
  const lastDay = new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 0);
  const daysInMonth = lastDay.getDate();
  const firstDayOfWeek = firstDay.getDay(); // 0 = Domingo, 1 = Lunes, etc.
  
  const monthLabel = viewDate.toLocaleString("es-ES",{month:"long", year:"numeric"});
  $("monthLabel").textContent = monthLabel;
  $("mesActualLabel").textContent = monthLabel;

  // Ajustar para que la semana empiece en Lunes (1)
  let startDay = firstDayOfWeek === 0 ? 6 : firstDayOfWeek - 1;

  // Crear celdas vacías para los días antes del primer día del mes
  for (let i = 0; i < startDay; i++) {
    const emptyDiv = document.createElement("div");
    emptyDiv.className = "calendar-empty";
    calendarEl.appendChild(emptyDiv);
  }

  // Crear celdas para cada día del mes
  for(let d = 1; d <= daysInMonth; d++){
    const dateObj = new Date(viewDate.getFullYear(), viewDate.getMonth(), d);
    const isoKey = keyForYMD(viewDate.getFullYear(), viewDate.getMonth(), d);
    const div = document.createElement("div");
    div.textContent = d;
    
    // Verificar si es domingo (0) para deshabilitar
    if(dateObj.getDay() === 0){
      div.classList.add("calendar-sunday");
      div.style.opacity = "0.4";
      div.style.cursor = "not-allowed";
    } else {
      div.addEventListener("click", ()=>{
        diaActivo = d; 
        añoActual = viewDate.getFullYear(); 
        mesActual = viewDate.getMonth();
        renderCalendar(); 
        updateView();
      });
    }
    
    // Marcar día activo
    if(d === diaActivo && viewDate.getMonth() === (new Date()).getMonth() && viewDate.getFullYear() === (new Date()).getFullYear()){
      div.classList.add("active");
    }
    
    // Mostrar mini total si hay ventas
    const totalForDay = ventasData[isoKey] ? ventasData[isoKey].total : 0;
    if(totalForDay > 0){
      const mini = document.createElement("div");
      mini.style.fontSize = ".7rem";
      mini.style.marginTop = "4px";
      mini.style.background = "rgba(255, 215, 0, 0.2)";
      mini.style.padding = "2px 4px";
      mini.style.borderRadius = "4px";
      mini.textContent = `$${formatMoney(totalForDay)}`;
      div.appendChild(mini);
    }
    
    calendarEl.appendChild(div);
  }
}

/* ---------- Abrir/cerrar modales ---------- */
function openModal(id){
  $(id).classList.remove("hidden");
}
function closeModal(id){
  $(id).classList.add("hidden");
}
document.querySelectorAll("[data-close]").forEach(b=> b.addEventListener("click", e=>{
  closeModal(e.target.dataset.close);
}));

/* ---------- Obtener productos vendidos en la venta actual ---------- */
function obtenerProductosVendidos() {
  const productosVendidos = {};
  const inputs = document.querySelectorAll(".qty-input");
  
  inputs.forEach(inp => {
    const qty = Math.max(0, parseInt(inp.value) || 0);
    if (qty > 0) {
      const nombre = inp.dataset.nombre;
      productosVendidos[nombre] = qty;
    }
  });
  
  return productosVendidos;
}

/* ---------- Registrar venta (solo Lunes a Sábado) ---------- */
function registrarVenta(){
  const fechaKey = keyForYMD(añoActual, mesActual, diaActivo);
  const dateObj = new Date(añoActual, mesActual, diaActivo);
  
  // Obtener número de pedido
  const numeroPedido = numeroPedidoInput.value.trim();
  if(!numeroPedido){
    showAlert("❌ Ingresa un número de pedido", "cancel");
    return;
  }
  
  // Validar que no sea domingo
  if(dateObj.getDay() === 0){
    showAlert("❌ No se pueden registrar ventas los domingos", "cancel");
    return;
  }

  if(!ventasData[fechaKey]) ventasData[fechaKey] = { productos: {}, total:0, historial: [], pedidos: {} };

  // Validar que el número de pedido no exista ya en este día
  if(ventasData[fechaKey].pedidos && ventasData[fechaKey].pedidos[numeroPedido]){
    showAlert("❌ Este número de pedido ya existe hoy", "cancel");
    return;
  }

  const inputs = document.querySelectorAll(".qty-input");
  let totalVenta = 0;
  let any = false;
  
  inputs.forEach(inp=>{
    const qty = Math.max(0, parseInt(inp.value)||0);
    if(qty>0){
      any = true;
      const nombre = inp.dataset.nombre;
      const precio = parseInt(inp.dataset.precio);
      ventasData[fechaKey].productos[nombre] = (ventasData[fechaKey].productos[nombre]||0) + qty;
      const subtotal = precio * qty;
      ventasData[fechaKey].total += subtotal;
      totalVenta += subtotal;
      inp.value = 0; // reset after adding
    }
  });

  if(!any) { showAlert("Selecciona al menos 1 producto.", "warn"); return; }

  const hora = new Date().toLocaleTimeString("es-CO",{hour:"2-digit",minute:"2-digit"});
  
  // GUARDAR PEDIDO
  if(!ventasData[fechaKey].pedidos) ventasData[fechaKey].pedidos = {};
  ventasData[fechaKey].pedidos[numeroPedido] = {
    hora: hora,
    total: totalVenta,
    productos: obtenerProductosVendidos()
  };
  
  ventasData[fechaKey].historial.push({ hora, total: totalVenta, pedido: numeroPedido });
  save();
  updateView();
  renderCalendar();
  
  // Limpiar campo de pedido
  numeroPedidoInput.value = "";
  
  showAlert(`Venta registrada con éxito 🎂 - Pedido: ${numeroPedido}`, "ok");
}

/* ---------- Abrir cancelar: lista de productos del día con cantidad ajustable ---------- */
function abrirCancelar(){
  cancelList.innerHTML = "";
  const fechaKey = keyForYMD(añoActual, mesActual, diaActivo);
  const data = ventasData[fechaKey];
  if(!data || Object.keys(data.productos).length===0){
    cancelList.innerHTML = "<p>No hay ventas registradas hoy.</p>";
    openModal("modalCancelar");
    return;
  }
  Object.entries(data.productos).forEach(([nombre, cantidad])=>{
    const precio = findPrice(nombre);
    cancelList.innerHTML += `
      <div style="display:flex;justify-content:space-between;align-items:center;padding:.4rem 0;border-bottom:1px solid #f3f3f3">
        <div><strong>${nombre}</strong><div style="font-size:.85rem;color:#666">$${formatMoney(precio)} · disponibles: ${cantidad}</div></div>
        <div style="display:flex;gap:.5rem;align-items:center">
          <input type="number" min="0" max="${cantidad}" value="0" class="cancel-qty" data-nombre="${nombre}" data-precio="${precio}" style="width:70px;padding:.35rem;border-radius:6px;border:1px solid #eee" />
        </div>
      </div>
    `;
  });
  openModal("modalCancelar");
}

/* ---------- Confirmar cancelación: resta cantidades y valores ---------- */
function confirmarCancelar(){
  const fechaKey = keyForYMD(añoActual, mesActual, diaActivo);
  const data = ventasData[fechaKey];
  if(!data) return;
  const cancels = document.querySelectorAll(".cancel-qty");
  let any = false;
  cancels.forEach(inp=>{
    const q = Math.max(0, parseInt(inp.value)||0);
    if(q>0){
      any = true;
      const nombre = inp.dataset.nombre;
      const precio = parseInt(inp.dataset.precio);
      data.productos[nombre] = (data.productos[nombre] || 0) - q;
      data.total -= precio * q;
      if(data.productos[nombre] <= 0) delete data.productos[nombre];
      inp.value = 0;
    }
  });
  if(!any){ showAlert("No seleccionaste cantidades para cancelar.", "warn"); return; }
  save();
  closeModal("modalCancelar");
  updateView();
  renderCalendar(); // Actualizar calendario
  showAlert("Venta(s) cancelada(s) correctamente ❌", "cancel");
}

/* ---------- Buscar precio por nombre ---------- */
function findPrice(nombre){
  for(const cat of Object.values(productos)){
    const item = cat.find(i => i.nombre === nombre);
    if(item) return item.precio;
  }
  return 0;
}

/* ---------- Reiniciar día (solo ese día) ---------- */
function reiniciarDia(){
  if(!confirm("¿Reiniciar ventas de este día? Esto eliminará las ventas del día seleccionado.")) return;
  const fechaKey = keyForYMD(añoActual, mesActual, diaActivo);
  ventasData[fechaKey] = { productos: {}, total:0, historial: [] };
  save(); 
  updateView();
  renderCalendar(); // Actualizar calendario
  showAlert("Día reiniciado ✨", "ok");
}

/* ---------- HORARIO en topbar ---------- */
function updateClock(){ horaActual.textContent = new Date().toLocaleTimeString("es-CO"); }
setInterval(updateClock, 1000); updateClock();

/* ---------- HISTORIAL (por día) ---------- */
function renderHistorial(){
  historialList.innerHTML = "";
  const keys = Object.keys(ventasData).sort((a,b)=> b.localeCompare(a));
  if(keys.length===0){ historialList.innerHTML = "<div style='opacity:.8'>Aún no hay ventas.</div>"; return; }
  keys.forEach(k=>{
    const dayParts = k.split("-");
    const day = dayParts[2];
    const month = dayParts[1];
    const arr = ventasData[k].historial || [];
    arr.forEach(h=>{
      const el = document.createElement("div");
      const pedidoText = h.pedido ? ` · Pedido: ${h.pedido}` : '';
      el.innerHTML = `<strong>${day}/${month}</strong> · ${h.hora} · $${formatMoney(h.total)}${pedidoText}`;
      historialList.appendChild(el);
    });
  });
}

/* ---------- CONSULTAR PEDIDOS ---------- */
function consultarPedidos() {
  const fechaSeleccionada = fechaConsultaInput.value;
  if (!fechaSeleccionada) {
    listaPedidos.innerHTML = "<small>Selecciona una fecha para ver los pedidos</small>";
    return;
  }

  const [year, month, day] = fechaSeleccionada.split('-');
  const fechaKey = `${year}-${parseInt(month)}-${parseInt(day)}`;
  const datosDia = ventasData[fechaKey];

  if (!datosDia || !datosDia.pedidos || Object.keys(datosDia.pedidos).length === 0) {
    listaPedidos.innerHTML = "<small>No hay pedidos registrados en esta fecha</small>";
    return;
  }

  let html = '';
  Object.entries(datosDia.pedidos).forEach(([numeroPedido, datosPedido]) => {
    html += `
      <div class="pedido-item">
        <span class="pedido-numero">${numeroPedido}</span>
        <span class="pedido-total">$${formatMoney(datosPedido.total)}</span>
      </div>
    `;
  });

  listaPedidos.innerHTML = html;
}

/* ---------- TOP 3 (día y mes) ---------- */
function computeTopDay(){
  const key = keyForYMD(añoActual, mesActual, diaActivo);
  const map = ventasData[key] ? ventasData[key].productos : {};
  return Object.entries(map).sort((a,b)=>b[1]-a[1]).slice(0,3).map((it,i)=>({rank:i+1,nombre:it[0],cantidad:it[1],precio:findPrice(it[0])}));
}
function computeTopMonth(){
  const acc = {};
  Object.keys(ventasData).forEach(k=>{
    const parts = k.split("-");
    const y = parseInt(parts[0]), m = parseInt(parts[1])-1;
    if(y===viewDate.getFullYear() && m===viewDate.getMonth()){
      const prod = ventasData[k].productos || {};
      Object.entries(prod).forEach(([n,c])=> acc[n] = (acc[n]||0)+c);
    }
  });
  return Object.entries(acc).sort((a,b)=>b[1]-a[1]).slice(0,3).map((it,i)=>({rank:i+1,nombre:it[0],cantidad:it[1],precio:findPrice(it[0])}));
}
function renderCarousel(trackEl, data){
  trackEl.innerHTML = "";
  if(data.length===0){ trackEl.innerHTML = `<div class="carousel-card">— Sin datos —</div>`; return; }
  data.forEach(p=>{
    const card = document.createElement("div");
    card.className = "carousel-card";
    card.innerHTML = `<div class="carousel-rank">#${p.rank}</div><div style="margin:.4rem 0;font-weight:700">${p.nombre}</div><div><small>x${p.cantidad} · $${formatMoney((p.precio||0)*p.cantidad)}</small></div>`;
    trackEl.appendChild(card);
  });
}

/* ---------- Carrusel automático ---------- */
let idxDia = 0, idxMes = 0;
function autoSlide(){
  setInterval(()=>{
    const diaCards = carouselTopDia.children.length;
    const mesCards = carouselTopMes.children.length;
    if(diaCards>1){
      idxDia = (idxDia+1) % diaCards;
      const w = carouselTopDia.children[0].getBoundingClientRect().width + 16;
      carouselTopDia.style.transform = `translateX(-${idxDia * w}px)`;
    }
    if(mesCards>1){
      idxMes = (idxMes+1) % mesCards;
      const w2 = carouselTopMes.children[0].getBoundingClientRect().width + 16;
      carouselTopMes.style.transform = `translateX(-${idxMes * w2}px)`;
    }
  }, 4000);
}

/* ---------- ACTUALIZAR VISTA ---------- */
function updateView(){
  const fechaKey = keyForYMD(añoActual, mesActual, diaActivo);
  const dataDia = ventasData[fechaKey] || { productos:{}, total:0, historial:[] };
  const totalDia = dataDia.total || 0;
  
  let totalMesVal = 0;
  Object.keys(ventasData).forEach(k=>{
    const parts = k.split("-");
    const y = parseInt(parts[0]), m = parseInt(parts[1])-1;
    if(y===viewDate.getFullYear() && m===viewDate.getMonth()){
      totalMesVal += ventasData[k].total || 0;
    }
  });

  const contador = Object.values(dataDia.productos || {}).reduce((a,b)=>a+b,0);

  contadorHoy.textContent = contador;
  totalHoy.textContent = `$${formatMoney(totalDia)}`;
  $("totalDia").textContent = `$${formatMoney(totalDia)}`;
  totalMes.textContent = formatMoney(totalMesVal);
  $("totalMes").textContent = formatMoney(totalMesVal);
  diaSeleccionado.textContent = `${diaActivo} / ${viewDate.getMonth()+1}`;
  ventasHoyCountEl.textContent = contador;

  renderHistorial();
  renderCarousel(carouselTopDia, computeTopDay());
  renderCarousel(carouselTopMes, computeTopMonth());
  save();
}

function mostrarDiaSemana() {
  const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
  const hoy = new Date();
  const diaSemana = dias[hoy.getDay()];
  const diaMes = hoy.getDate();
  const mes = hoy.toLocaleString('es-ES', { month: 'long' });

  const header = document.getElementById('diaSemanaHeader');
  if (header) {
    header.innerHTML = `<strong>${diaSemana.toUpperCase()}</strong> — ${diaMes} de ${mes.charAt(0).toUpperCase() + mes.slice(1)}`;
  }
}

/* ---------- EXPORTAR JSON ---------- */
$("btnExportar").addEventListener("click", ()=>{
  const dataStr = JSON.stringify(ventasData, null, 2);
  const blob = new Blob([dataStr], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `ventas_${new Date().toISOString().slice(0,10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
  showAlert("Datos exportados ✅", "ok");
});

/* ---------- ALERTA VISUAL ---------- */
function showAlert(msg, tipo="info"){
  alertaEl.textContent = msg;
  alertaEl.className = "alerta-visual show";
  alertaEl.classList.remove("ok","cancel");
  if(tipo==="ok") alertaEl.classList.add("ok");
  if(tipo==="cancel") alertaEl.classList.add("cancel");
  setTimeout(()=>{ alertaEl.classList.remove("show"); setTimeout(()=> alertaEl.className="alerta-visual hidden",300); }, 2500);
}

/* ---------- EVENTOS UI ---------- */
$("btnAbrirRegistrar").addEventListener("click", ()=>{
  pvFecha.textContent = `${diaActivo}/${viewDate.getMonth()+1}/${viewDate.getFullYear()}`;
  renderProductCards();
  openModal("modalRegistrar");
});
$("registrarBtn").addEventListener("click", ()=>{ registrarVenta(); closeModal("modalRegistrar"); });
$("btnAbrirCancelar").addEventListener("click", ()=>{ abrirCancelar(); });
$("confirmarCancelar").addEventListener("click", confirmarCancelar );
$("btnReiniciarDia").addEventListener("click", reiniciarDia);
$("prevMonth").addEventListener("click", ()=>{ viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth()-1, 1); renderCalendar(); updateView(); });
$("nextMonth").addEventListener("click", ()=>{ viewDate = new Date(viewDate.getFullYear(), viewDate.getMonth()+1, 1); renderCalendar(); updateView(); });
btnBuscarPedidos.addEventListener("click", consultarPedidos);

// Configurar fecha actual por defecto en el campo de consulta
fechaConsultaInput.valueAsDate = new Date();

/* ---------- INIT ---------- */
(function init(){
  renderCalendar();
  updateView();
  mostrarDiaSemana();
  setTimeout(autoSlide, 500);
})();