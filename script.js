document.addEventListener('DOMContentLoaded', function () {
  const body = document.body;
  const modoBtn = document.getElementById('modoBtn');

  const buscador = document.getElementById('buscador');
  const categoria = document.getElementById('categoria');
  const limpiarBusqueda = document.getElementById('limpiarBusqueda');
  const resultadoBusqueda = document.getElementById('resultadoBusqueda');
  const items = document.querySelectorAll('.item-busqueda');

  const botonesComprar = document.querySelectorAll('.btn-comprar');

  const form = document.getElementById('contactForm');
  const mensaje = document.getElementById('mensaje');
  const contador = document.getElementById('contador');
  const formAlert = document.getElementById('formAlert');

  // MODO OSCURO
  modoBtn.addEventListener('click', function () {
    body.classList.toggle('dark-mode');

    if (body.classList.contains('dark-mode')) {
      modoBtn.textContent = 'Modo claro';
    } else {
      modoBtn.textContent = 'Modo oscuro';
    }
  });

  // BUSCADOR
  function filtrarBusqueda() {
    const textoBuscado = buscador.value.toLowerCase().trim();
    const categoriaElegida = categoria.value;
    let totalVisibles = 0;

    items.forEach(function (item) {
      const textoItem = item.dataset.texto.toLowerCase();
      const categoriaItem = item.dataset.categoria;

      const coincideTexto = textoItem.includes(textoBuscado);
      const coincideCategoria = categoriaElegida === 'todos' || categoriaElegida === categoriaItem;

      if (coincideTexto && coincideCategoria) {
        item.classList.remove('oculto');
        totalVisibles++;
      } else {
        item.classList.add('oculto');
      }
    });

    if (textoBuscado === '' && categoriaElegida === 'todos') {
      resultadoBusqueda.textContent = 'Mostrando todos los resultados.';
    } else if (totalVisibles === 0) {
      resultadoBusqueda.textContent = 'No se encontraron resultados. Prueba con robot, PLC, SCADA o IoT.';
    } else {
      resultadoBusqueda.textContent = `Se encontraron ${totalVisibles} resultado(s).`;
    }
  }

  buscador.addEventListener('input', filtrarBusqueda);
  categoria.addEventListener('change', filtrarBusqueda);

  limpiarBusqueda.addEventListener('click', function () {
    buscador.value = '';
    categoria.value = 'todos';
    filtrarBusqueda();
  });

  // BOTONES DE COMPRA SIMULADA
  botonesComprar.forEach(function (boton) {
    boton.addEventListener('click', function () {
      const producto = boton.dataset.producto;
      alert(`Has seleccionado "${producto}". Esta compra es simulada para la práctica de BorjaAutomation.`);

      boton.textContent = 'Añadido';
      setTimeout(function () {
        boton.textContent = 'Comprar ahora';
      }, 1200);
    });
  });

  // CONTADOR DE CARACTERES
  function actualizarContador() {
    const maximo = mensaje.getAttribute('maxlength');
    contador.textContent = `${mensaje.value.length}/${maximo}`;
  }

  mensaje.addEventListener('input', actualizarContador);
  actualizarContador();

  // FORMULARIO
  form.addEventListener('submit', function (event) {
    event.preventDefault();
    form.classList.add('was-validated');

    if (!form.checkValidity()) {
      formAlert.className = 'alert alert-danger mt-4';
      formAlert.textContent = 'Revisa los campos antes de enviar.';
      return;
    }

    const nombre = document.getElementById('nombre').value.trim();

    formAlert.className = 'alert alert-success mt-4';
    formAlert.textContent = `Gracias, ${nombre}. Tu consulta para BorjaAutomation se ha registrado de forma simulada.`;

    form.reset();
    form.classList.remove('was-validated');
    actualizarContador();
  });
});