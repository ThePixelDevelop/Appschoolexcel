// Edita este arreglo cada vez que agregues o quites archivos en la carpeta "archivos/"
    const ARCHIVOS = [
      {
        nombre: "PDF Version - Actividad Excel 5 - Formato Condicional",
        imagen: "Archivos/book.gif",
        ruta: "Archivos/ActividadMISIONMARTESESION1.pdf",
        tipo: "PDF",
        fecha: "2026-12-14",
        descripcion: "Documento PDF que explica el desarrollo de la actividad #5 En su primera sesión de trabajo, utilizando el software Microsoft Excel."
      },
      {
        nombre: "PNG Version - Actividad Excel 5 - Formato Condicional SESION 1",
        imagen: "Archivos/excel-file.png",
        ruta: "Archivos/Actividad5infografiasesion1.png",
        tipo: "PNG",
        fecha: "2026-12-14",
        descripcion: "Infografía que explica el desarrollo de la actividad #5 En su primera sesión de trabajo, utilizando el software Microsoft Excel."
      },
      {
        nombre: "PDF Version - Actividad Excel 5 - Formato Condicional SESION 2",
        imagen: "Archivos/excel-file.png",
        ruta: "Archivos/ActividadMISIONMARTESESION2.pdf",
        tipo: "PDF",
        fecha: "2026-12-15",
        descripcion: "Infografía que explica el desarrollo de la actividad #5 En su segunda sesión de trabajo, utilizando el software Microsoft Excel."
      }
      //{
        //nombre: "Ejercicios de práctica - Semana 1",
        //ruta: "archivos/ejercicios-semana1.zip",
        //tipo: "ZIP",
        //fecha: "2026-11-22"
      //}
    ];

    const listaEl = document.getElementById("lista-archivos");
    const buscadorEl = document.getElementById("buscador");

    function renderizar(filtro = "") {
      const consulta = filtro.trim().toLowerCase();
      const filtrados = ARCHIVOS.filter((item) =>
        item.nombre.toLowerCase().includes(consulta) ||
        item.tipo.toLowerCase().includes(consulta) ||
        item.ruta.toLowerCase().includes(consulta)
      );

      if (filtrados.length === 0) {
        listaEl.innerHTML = '<div class="vacio">No se encontraron archivos con ese filtro.</div>';
        return;
      }

      listaEl.innerHTML = filtrados
        .map(
          (item) => `
          <article class="archivo">
            <div>
              <img src="${escaparHTML(item.imagen)}" alt="" width=64px height=64px>
            </div>
            <div>
              <p class="archivo-titulo">${escaparHTML(item.nombre)}</p>
              <div class="archivo-meta">${escaparHTML(item.tipo)} · Subido: ${escaparHTML(item.fecha)}</div>
              <div class="archivo-meta">${escaparHTML(item.descripcion)}</div>
            </div>
            <a class="btn-descargar" href="${escaparHTML(item.ruta)}" download>Descargar</a>
          </article>
        `
        )
        .join("");
    }

    function escaparHTML(texto) {
      const div = document.createElement("div");
      div.textContent = texto;
      return div.innerHTML;
    }

    buscadorEl.addEventListener("input", (e) => renderizar(e.target.value));
    renderizar();