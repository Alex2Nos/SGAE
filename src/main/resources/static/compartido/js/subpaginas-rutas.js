/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/compartido/js/subpaginas-rutas.js
 * PARA QUÉ SIRVE: Acciones de recursos compartidos: subpaginas rutas. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 */
/* UI13.37 | Rutas de subapartados. */
window.SGAESubrutas=Object.freeze({
  "jefatura": {
    "actividades/deportivas": {
      "parent": "actividades",
      "id": "deportivas",
      "title": "Deportiva",
      "kind": "filtro",
      "cat": "Deportiva"
    },
    "actividades/culturales": {
      "parent": "actividades",
      "id": "culturales",
      "title": "Cultural",
      "kind": "filtro",
      "cat": "Cultural"
    },
    "actividades/civicas": {
      "parent": "actividades",
      "id": "civicas",
      "title": "Cívica",
      "kind": "filtro",
      "cat": "Cívica"
    },
    "actividades/academicas": {
      "parent": "actividades",
      "id": "academicas",
      "title": "Académica",
      "kind": "filtro",
      "cat": "Académica"
    },
    "actividades/otra-categoria": {
      "parent": "actividades",
      "id": "otra-categoria",
      "title": "Otra categoría",
      "kind": "filtro",
      "cat": ""
    },
    "grupos/deportivas": {
      "parent": "grupos",
      "id": "deportivas",
      "title": "Deportiva",
      "kind": "filtro",
      "cat": "Deportiva"
    },
    "grupos/culturales": {
      "parent": "grupos",
      "id": "culturales",
      "title": "Cultural",
      "kind": "filtro",
      "cat": "Cultural"
    },
    "grupos/civicas": {
      "parent": "grupos",
      "id": "civicas",
      "title": "Cívica",
      "kind": "filtro",
      "cat": "Cívica"
    },
    "grupos/academicas": {
      "parent": "grupos",
      "id": "academicas",
      "title": "Académica",
      "kind": "filtro",
      "cat": "Académica"
    },
    "grupos/otra-categoria": {
      "parent": "grupos",
      "id": "otra-categoria",
      "title": "Otra categoría",
      "kind": "filtro",
      "cat": ""
    },
    "grupos/extraescolares": {
      "parent": "grupos",
      "id": "extraescolares",
      "title": "Extraescolar",
      "kind": "filtro",
      "tipo": "Extraescolar"
    },
    "grupos/extraescolares-deportivas": {
      "parent": "grupos",
      "id": "extraescolares-deportivas",
      "title": "Extraescolar · Deportiva",
      "kind": "filtro",
      "cat": "Deportiva",
      "tipo": "Extraescolar"
    },
    "grupos/extraescolares-culturales": {
      "parent": "grupos",
      "id": "extraescolares-culturales",
      "title": "Extraescolar · Cultural",
      "kind": "filtro",
      "cat": "Cultural",
      "tipo": "Extraescolar"
    },
    "grupos/extraescolares-civicas": {
      "parent": "grupos",
      "id": "extraescolares-civicas",
      "title": "Extraescolar · Cívica",
      "kind": "filtro",
      "cat": "Cívica",
      "tipo": "Extraescolar"
    },
    "grupos/extraescolares-academicas": {
      "parent": "grupos",
      "id": "extraescolares-academicas",
      "title": "Extraescolar · Académica",
      "kind": "filtro",
      "cat": "Académica",
      "tipo": "Extraescolar"
    },
    "grupos/extraescolares-otra-categoria": {
      "parent": "grupos",
      "id": "extraescolares-otra-categoria",
      "title": "Extraescolar · Otra categoría",
      "kind": "filtro",
      "cat": "",
      "tipo": "Extraescolar"
    },
    "grupos/selectivos": {
      "parent": "grupos",
      "id": "selectivos",
      "title": "Selectivo",
      "kind": "filtro",
      "tipo": "Selectivo"
    },
    "grupos/selectivos-deportivas": {
      "parent": "grupos",
      "id": "selectivos-deportivas",
      "title": "Selectivo · Deportiva",
      "kind": "filtro",
      "cat": "Deportiva",
      "tipo": "Selectivo"
    },
    "grupos/selectivos-culturales": {
      "parent": "grupos",
      "id": "selectivos-culturales",
      "title": "Selectivo · Cultural",
      "kind": "filtro",
      "cat": "Cultural",
      "tipo": "Selectivo"
    },
    "grupos/selectivos-civicas": {
      "parent": "grupos",
      "id": "selectivos-civicas",
      "title": "Selectivo · Cívica",
      "kind": "filtro",
      "cat": "Cívica",
      "tipo": "Selectivo"
    },
    "grupos/selectivos-academicas": {
      "parent": "grupos",
      "id": "selectivos-academicas",
      "title": "Selectivo · Académica",
      "kind": "filtro",
      "cat": "Académica",
      "tipo": "Selectivo"
    },
    "grupos/selectivos-otra-categoria": {
      "parent": "grupos",
      "id": "selectivos-otra-categoria",
      "title": "Selectivo · Otra categoría",
      "kind": "filtro",
      "cat": "",
      "tipo": "Selectivo"
    },
    "grupos/otro-tipo": {
      "parent": "grupos",
      "id": "otro-tipo",
      "title": "Otro tipo",
      "kind": "filtro",
      "tipo": ""
    },
    "grupos/otro-tipo-deportivas": {
      "parent": "grupos",
      "id": "otro-tipo-deportivas",
      "title": "Otro tipo · Deportiva",
      "kind": "filtro",
      "cat": "Deportiva",
      "tipo": ""
    },
    "grupos/otro-tipo-culturales": {
      "parent": "grupos",
      "id": "otro-tipo-culturales",
      "title": "Otro tipo · Cultural",
      "kind": "filtro",
      "cat": "Cultural",
      "tipo": ""
    },
    "grupos/otro-tipo-civicas": {
      "parent": "grupos",
      "id": "otro-tipo-civicas",
      "title": "Otro tipo · Cívica",
      "kind": "filtro",
      "cat": "Cívica",
      "tipo": ""
    },
    "grupos/otro-tipo-academicas": {
      "parent": "grupos",
      "id": "otro-tipo-academicas",
      "title": "Otro tipo · Académica",
      "kind": "filtro",
      "cat": "Académica",
      "tipo": ""
    },
    "grupos/otro-tipo-otra-categoria": {
      "parent": "grupos",
      "id": "otro-tipo-otra-categoria",
      "title": "Otro tipo · Otra categoría",
      "kind": "filtro",
      "cat": "",
      "tipo": ""
    },
    "horarios-lugares/deportivas": {
      "parent": "horarios-lugares",
      "id": "deportivas",
      "title": "Deportiva",
      "kind": "filtro",
      "cat": "Deportiva"
    },
    "horarios-lugares/culturales": {
      "parent": "horarios-lugares",
      "id": "culturales",
      "title": "Cultural",
      "kind": "filtro",
      "cat": "Cultural"
    },
    "horarios-lugares/civicas": {
      "parent": "horarios-lugares",
      "id": "civicas",
      "title": "Cívica",
      "kind": "filtro",
      "cat": "Cívica"
    },
    "horarios-lugares/academicas": {
      "parent": "horarios-lugares",
      "id": "academicas",
      "title": "Académica",
      "kind": "filtro",
      "cat": "Académica"
    },
    "horarios-lugares/otra-categoria": {
      "parent": "horarios-lugares",
      "id": "otra-categoria",
      "title": "Otra categoría",
      "kind": "filtro",
      "cat": ""
    },
    "horarios-lugares/extraescolares": {
      "parent": "horarios-lugares",
      "id": "extraescolares",
      "title": "Extraescolar",
      "kind": "filtro",
      "tipo": "Extraescolar"
    },
    "horarios-lugares/extraescolares-deportivas": {
      "parent": "horarios-lugares",
      "id": "extraescolares-deportivas",
      "title": "Extraescolar · Deportiva",
      "kind": "filtro",
      "cat": "Deportiva",
      "tipo": "Extraescolar"
    },
    "horarios-lugares/extraescolares-culturales": {
      "parent": "horarios-lugares",
      "id": "extraescolares-culturales",
      "title": "Extraescolar · Cultural",
      "kind": "filtro",
      "cat": "Cultural",
      "tipo": "Extraescolar"
    },
    "horarios-lugares/extraescolares-civicas": {
      "parent": "horarios-lugares",
      "id": "extraescolares-civicas",
      "title": "Extraescolar · Cívica",
      "kind": "filtro",
      "cat": "Cívica",
      "tipo": "Extraescolar"
    },
    "horarios-lugares/extraescolares-academicas": {
      "parent": "horarios-lugares",
      "id": "extraescolares-academicas",
      "title": "Extraescolar · Académica",
      "kind": "filtro",
      "cat": "Académica",
      "tipo": "Extraescolar"
    },
    "horarios-lugares/extraescolares-otra-categoria": {
      "parent": "horarios-lugares",
      "id": "extraescolares-otra-categoria",
      "title": "Extraescolar · Otra categoría",
      "kind": "filtro",
      "cat": "",
      "tipo": "Extraescolar"
    },
    "horarios-lugares/selectivos": {
      "parent": "horarios-lugares",
      "id": "selectivos",
      "title": "Selectivo",
      "kind": "filtro",
      "tipo": "Selectivo"
    },
    "horarios-lugares/selectivos-deportivas": {
      "parent": "horarios-lugares",
      "id": "selectivos-deportivas",
      "title": "Selectivo · Deportiva",
      "kind": "filtro",
      "cat": "Deportiva",
      "tipo": "Selectivo"
    },
    "horarios-lugares/selectivos-culturales": {
      "parent": "horarios-lugares",
      "id": "selectivos-culturales",
      "title": "Selectivo · Cultural",
      "kind": "filtro",
      "cat": "Cultural",
      "tipo": "Selectivo"
    },
    "horarios-lugares/selectivos-civicas": {
      "parent": "horarios-lugares",
      "id": "selectivos-civicas",
      "title": "Selectivo · Cívica",
      "kind": "filtro",
      "cat": "Cívica",
      "tipo": "Selectivo"
    },
    "horarios-lugares/selectivos-academicas": {
      "parent": "horarios-lugares",
      "id": "selectivos-academicas",
      "title": "Selectivo · Académica",
      "kind": "filtro",
      "cat": "Académica",
      "tipo": "Selectivo"
    },
    "horarios-lugares/selectivos-otra-categoria": {
      "parent": "horarios-lugares",
      "id": "selectivos-otra-categoria",
      "title": "Selectivo · Otra categoría",
      "kind": "filtro",
      "cat": "",
      "tipo": "Selectivo"
    },
    "horarios-lugares/otro-tipo": {
      "parent": "horarios-lugares",
      "id": "otro-tipo",
      "title": "Otro tipo",
      "kind": "filtro",
      "tipo": ""
    },
    "horarios-lugares/otro-tipo-deportivas": {
      "parent": "horarios-lugares",
      "id": "otro-tipo-deportivas",
      "title": "Otro tipo · Deportiva",
      "kind": "filtro",
      "cat": "Deportiva",
      "tipo": ""
    },
    "horarios-lugares/otro-tipo-culturales": {
      "parent": "horarios-lugares",
      "id": "otro-tipo-culturales",
      "title": "Otro tipo · Cultural",
      "kind": "filtro",
      "cat": "Cultural",
      "tipo": ""
    },
    "horarios-lugares/otro-tipo-civicas": {
      "parent": "horarios-lugares",
      "id": "otro-tipo-civicas",
      "title": "Otro tipo · Cívica",
      "kind": "filtro",
      "cat": "Cívica",
      "tipo": ""
    },
    "horarios-lugares/otro-tipo-academicas": {
      "parent": "horarios-lugares",
      "id": "otro-tipo-academicas",
      "title": "Otro tipo · Académica",
      "kind": "filtro",
      "cat": "Académica",
      "tipo": ""
    },
    "horarios-lugares/otro-tipo-otra-categoria": {
      "parent": "horarios-lugares",
      "id": "otro-tipo-otra-categoria",
      "title": "Otro tipo · Otra categoría",
      "kind": "filtro",
      "cat": "",
      "tipo": ""
    },
    "actividades/registrar": {
      "parent": "actividades",
      "id": "registrar",
      "title": "Registrar · actividades",
      "kind": "editor",
      "action": "form"
    },
    "actividades/editar": {
      "parent": "actividades",
      "id": "editar",
      "title": "Editar · actividades",
      "kind": "editor",
      "action": "form"
    },
    "grupos/registrar": {
      "parent": "grupos",
      "id": "registrar",
      "title": "Registrar · grupos",
      "kind": "editor",
      "action": "form"
    },
    "grupos/editar": {
      "parent": "grupos",
      "id": "editar",
      "title": "Editar · grupos",
      "kind": "editor",
      "action": "form"
    },
    "periodos/registrar": {
      "parent": "periodos",
      "id": "registrar",
      "title": "Registrar · periodos",
      "kind": "editor",
      "action": "form"
    },
    "periodos/editar": {
      "parent": "periodos",
      "id": "editar",
      "title": "Editar · periodos",
      "kind": "editor",
      "action": "form"
    },
    "turnos/registrar": {
      "parent": "turnos",
      "id": "registrar",
      "title": "Registrar · turnos",
      "kind": "editor",
      "action": "form"
    },
    "turnos/editar": {
      "parent": "turnos",
      "id": "editar",
      "title": "Editar · turnos",
      "kind": "editor",
      "action": "form"
    },
    "categorias/registrar": {
      "parent": "categorias",
      "id": "registrar",
      "title": "Registrar · categorias",
      "kind": "editor",
      "action": "form"
    },
    "categorias/editar": {
      "parent": "categorias",
      "id": "editar",
      "title": "Editar · categorias",
      "kind": "editor",
      "action": "form"
    },
    "lugares/registrar": {
      "parent": "lugares",
      "id": "registrar",
      "title": "Registrar · lugares",
      "kind": "editor",
      "action": "form"
    },
    "lugares/editar": {
      "parent": "lugares",
      "id": "editar",
      "title": "Editar · lugares",
      "kind": "editor",
      "action": "form"
    },
    "planteles/registrar": {
      "parent": "planteles",
      "id": "registrar",
      "title": "Registrar · planteles",
      "kind": "editor",
      "action": "form"
    },
    "planteles/editar": {
      "parent": "planteles",
      "id": "editar",
      "title": "Editar · planteles",
      "kind": "editor",
      "action": "form"
    },
    "eventos/registrar": {
      "parent": "eventos",
      "id": "registrar",
      "title": "Registrar · eventos",
      "kind": "editor",
      "action": "form"
    },
    "eventos/editar": {
      "parent": "eventos",
      "id": "editar",
      "title": "Editar · eventos",
      "kind": "editor",
      "action": "form"
    },
    "inventario/registrar": {
      "parent": "inventario",
      "id": "registrar",
      "title": "Registrar · inventario",
      "kind": "editor",
      "action": "form"
    },
    "inventario/editar": {
      "parent": "inventario",
      "id": "editar",
      "title": "Editar · inventario",
      "kind": "editor",
      "action": "form"
    },
    "alumnos/registrar": {
      "parent": "alumnos",
      "id": "registrar",
      "title": "Registrar · alumnos",
      "kind": "editor",
      "action": "form"
    },
    "alumnos/editar": {
      "parent": "alumnos",
      "id": "editar",
      "title": "Editar · alumnos",
      "kind": "editor",
      "action": "form"
    },
    "docentes/registrar": {
      "parent": "docentes",
      "id": "registrar",
      "title": "Registrar · docentes",
      "kind": "editor",
      "action": "form"
    },
    "docentes/editar": {
      "parent": "docentes",
      "id": "editar",
      "title": "Editar · docentes",
      "kind": "editor",
      "action": "form"
    },
    "inscripciones/registrar": {
      "parent": "inscripciones",
      "id": "registrar",
      "title": "Registrar · inscripciones",
      "kind": "editor",
      "action": "form"
    },
    "inscripciones/editar": {
      "parent": "inscripciones",
      "id": "editar",
      "title": "Editar · inscripciones",
      "kind": "editor",
      "action": "form"
    },
    "movimientos/registrar": {
      "parent": "movimientos",
      "id": "registrar",
      "title": "Registrar · movimientos",
      "kind": "editor",
      "action": "form"
    },
    "movimientos/editar": {
      "parent": "movimientos",
      "id": "editar",
      "title": "Editar · movimientos",
      "kind": "editor",
      "action": "form"
    },
    "constancias/registrar": {
      "parent": "constancias",
      "id": "registrar",
      "title": "Registrar · constancias",
      "kind": "editor",
      "action": "form"
    },
    "constancias/editar": {
      "parent": "constancias",
      "id": "editar",
      "title": "Editar · constancias",
      "kind": "editor",
      "action": "form"
    },
    "grupos/cupos": {
      "parent": "grupos",
      "id": "cupos",
      "title": "Administrar cupos",
      "kind": "editor",
      "action": "form"
    },
    "grupos/estudiantes": {
      "parent": "grupos",
      "id": "estudiantes",
      "title": "Estudiantes inscritos",
      "kind": "consulta",
      "action": "estudiantes"
    },
    "grupos/historial": {
      "parent": "grupos",
      "id": "historial",
      "title": "Historial de inscripciones",
      "kind": "consulta",
      "action": "estudiantes"
    },
    "grupos/inscripciones-periodo": {
      "parent": "grupos",
      "id": "inscripciones-periodo",
      "title": "Inscripciones del periodo",
      "kind": "consulta",
      "action": "inscripciones"
    },
    "horarios-lugares/administrar": {
      "parent": "horarios-lugares",
      "id": "administrar",
      "title": "Administrar horario",
      "kind": "dialogo",
      "action": "programacion"
    },
    "inventario/prestar": {
      "parent": "inventario",
      "id": "prestar",
      "title": "Registrar préstamo",
      "kind": "editor",
      "action": "prestar"
    },
    "inventario/devolver": {
      "parent": "inventario",
      "id": "devolver",
      "title": "Registrar devolución",
      "kind": "editor",
      "action": "devolver"
    },
    "inventario/autorizar-solicitud": {
      "parent": "inventario",
      "id": "autorizar-solicitud",
      "title": "Autorizar solicitud",
      "kind": "editor",
      "action": "solicitud"
    },
    "inventario/rechazar-solicitud": {
      "parent": "inventario",
      "id": "rechazar-solicitud",
      "title": "Rechazar solicitud",
      "kind": "editor",
      "action": "solicitud"
    },
    "inventario/confirmar-devolucion": {
      "parent": "inventario",
      "id": "confirmar-devolucion",
      "title": "Confirmar devolución",
      "kind": "editor",
      "action": "solicitud-devolucion"
    },
    "inventario/rechazar-devolucion": {
      "parent": "inventario",
      "id": "rechazar-devolucion",
      "title": "Rechazar devolución",
      "kind": "editor",
      "action": "solicitud-devolucion"
    },
    "maestros/asignar-grupo": {
      "parent": "maestros",
      "id": "asignar-grupo",
      "title": "Asignar grupo",
      "kind": "consulta",
      "action": "asignar-grupo"
    },
    "planteles/lugar-registrar": {
      "parent": "planteles",
      "id": "lugar-registrar",
      "title": "Registrar sede externa",
      "kind": "editor",
      "action": "form"
    },
    "planteles/lugar-editar": {
      "parent": "planteles",
      "id": "lugar-editar",
      "title": "Editar sede externa",
      "kind": "editor",
      "action": "form"
    },
    "constancias/consulta-general": {
      "parent": "constancias",
      "id": "consulta-general",
      "title": "Consulta general de constancias",
      "kind": "dialogo",
      "action": "consulta-constancias"
    },
    "constancias/por-grupo": {
      "parent": "constancias",
      "id": "por-grupo",
      "title": "Constancias por grupo",
      "kind": "dialogo",
      "action": "constancias-grupo"
    },
    "reportes-vivo/configurar": {
      "parent": "reportes-vivo",
      "id": "configurar",
      "title": "Configurar reporte",
      "kind": "dialogo",
      "action": "reporte"
    }
  },
  "acceso": {
    "page-guest-catalog/deportivas": {
      "parent": "page-guest-catalog",
      "id": "deportivas",
      "title": "Deportiva",
      "kind": "filtro",
      "cat": "Deportiva"
    },
    "page-guest-catalog/culturales": {
      "parent": "page-guest-catalog",
      "id": "culturales",
      "title": "Cultural",
      "kind": "filtro",
      "cat": "Cultural"
    },
    "page-guest-catalog/civicas": {
      "parent": "page-guest-catalog",
      "id": "civicas",
      "title": "Cívica",
      "kind": "filtro",
      "cat": "Cívica"
    },
    "page-guest-catalog/academicas": {
      "parent": "page-guest-catalog",
      "id": "academicas",
      "title": "Académica",
      "kind": "filtro",
      "cat": "Académica"
    },
    "page-guest-catalog/otra-categoria": {
      "parent": "page-guest-catalog",
      "id": "otra-categoria",
      "title": "Otra categoría",
      "kind": "filtro",
      "cat": ""
    },
    "page-guest-catalog/extraescolares": {
      "parent": "page-guest-catalog",
      "id": "extraescolares",
      "title": "Extraescolar",
      "kind": "filtro",
      "tipo": "Extraescolar"
    },
    "page-guest-catalog/extraescolares-deportivas": {
      "parent": "page-guest-catalog",
      "id": "extraescolares-deportivas",
      "title": "Extraescolar · Deportiva",
      "kind": "filtro",
      "cat": "Deportiva",
      "tipo": "Extraescolar"
    },
    "page-guest-catalog/extraescolares-culturales": {
      "parent": "page-guest-catalog",
      "id": "extraescolares-culturales",
      "title": "Extraescolar · Cultural",
      "kind": "filtro",
      "cat": "Cultural",
      "tipo": "Extraescolar"
    },
    "page-guest-catalog/extraescolares-civicas": {
      "parent": "page-guest-catalog",
      "id": "extraescolares-civicas",
      "title": "Extraescolar · Cívica",
      "kind": "filtro",
      "cat": "Cívica",
      "tipo": "Extraescolar"
    },
    "page-guest-catalog/extraescolares-academicas": {
      "parent": "page-guest-catalog",
      "id": "extraescolares-academicas",
      "title": "Extraescolar · Académica",
      "kind": "filtro",
      "cat": "Académica",
      "tipo": "Extraescolar"
    },
    "page-guest-catalog/extraescolares-otra-categoria": {
      "parent": "page-guest-catalog",
      "id": "extraescolares-otra-categoria",
      "title": "Extraescolar · Otra categoría",
      "kind": "filtro",
      "cat": "",
      "tipo": "Extraescolar"
    },
    "page-guest-catalog/selectivos": {
      "parent": "page-guest-catalog",
      "id": "selectivos",
      "title": "Selectivo",
      "kind": "filtro",
      "tipo": "Selectivo"
    },
    "page-guest-catalog/selectivos-deportivas": {
      "parent": "page-guest-catalog",
      "id": "selectivos-deportivas",
      "title": "Selectivo · Deportiva",
      "kind": "filtro",
      "cat": "Deportiva",
      "tipo": "Selectivo"
    },
    "page-guest-catalog/selectivos-culturales": {
      "parent": "page-guest-catalog",
      "id": "selectivos-culturales",
      "title": "Selectivo · Cultural",
      "kind": "filtro",
      "cat": "Cultural",
      "tipo": "Selectivo"
    },
    "page-guest-catalog/selectivos-civicas": {
      "parent": "page-guest-catalog",
      "id": "selectivos-civicas",
      "title": "Selectivo · Cívica",
      "kind": "filtro",
      "cat": "Cívica",
      "tipo": "Selectivo"
    },
    "page-guest-catalog/selectivos-academicas": {
      "parent": "page-guest-catalog",
      "id": "selectivos-academicas",
      "title": "Selectivo · Académica",
      "kind": "filtro",
      "cat": "Académica",
      "tipo": "Selectivo"
    },
    "page-guest-catalog/selectivos-otra-categoria": {
      "parent": "page-guest-catalog",
      "id": "selectivos-otra-categoria",
      "title": "Selectivo · Otra categoría",
      "kind": "filtro",
      "cat": "",
      "tipo": "Selectivo"
    },
    "page-guest-catalog/otro-tipo": {
      "parent": "page-guest-catalog",
      "id": "otro-tipo",
      "title": "Otro tipo",
      "kind": "filtro",
      "tipo": ""
    },
    "page-guest-catalog/otro-tipo-deportivas": {
      "parent": "page-guest-catalog",
      "id": "otro-tipo-deportivas",
      "title": "Otro tipo · Deportiva",
      "kind": "filtro",
      "cat": "Deportiva",
      "tipo": ""
    },
    "page-guest-catalog/otro-tipo-culturales": {
      "parent": "page-guest-catalog",
      "id": "otro-tipo-culturales",
      "title": "Otro tipo · Cultural",
      "kind": "filtro",
      "cat": "Cultural",
      "tipo": ""
    },
    "page-guest-catalog/otro-tipo-civicas": {
      "parent": "page-guest-catalog",
      "id": "otro-tipo-civicas",
      "title": "Otro tipo · Cívica",
      "kind": "filtro",
      "cat": "Cívica",
      "tipo": ""
    },
    "page-guest-catalog/otro-tipo-academicas": {
      "parent": "page-guest-catalog",
      "id": "otro-tipo-academicas",
      "title": "Otro tipo · Académica",
      "kind": "filtro",
      "cat": "Académica",
      "tipo": ""
    },
    "page-guest-catalog/otro-tipo-otra-categoria": {
      "parent": "page-guest-catalog",
      "id": "otro-tipo-otra-categoria",
      "title": "Otro tipo · Otra categoría",
      "kind": "filtro",
      "cat": "",
      "tipo": ""
    },
    "page-guest-events/futuro": {
      "parent": "page-guest-events",
      "id": "futuro",
      "title": "futuro",
      "kind": "pestana",
      "action": "eventos"
    },
    "page-guest-events/presente": {
      "parent": "page-guest-events",
      "id": "presente",
      "title": "presente",
      "kind": "pestana",
      "action": "eventos"
    },
    "page-guest-events/pasado": {
      "parent": "page-guest-events",
      "id": "pasado",
      "title": "pasado",
      "kind": "pestana",
      "action": "eventos"
    },
    "page-map/campus": {
      "parent": "page-map",
      "id": "campus",
      "title": "Plantel",
      "kind": "pestana",
      "action": "mapa"
    },
    "page-map/unidad-deportiva": {
      "parent": "page-map",
      "id": "unidad-deportiva",
      "title": "Unidad Deportiva",
      "kind": "pestana",
      "action": "mapa"
    }
  },
  "alumno": {
    "oferta/deportivas": {
      "parent": "oferta",
      "id": "deportivas",
      "title": "Deportiva",
      "kind": "filtro",
      "cat": "Deportiva"
    },
    "oferta/culturales": {
      "parent": "oferta",
      "id": "culturales",
      "title": "Cultural",
      "kind": "filtro",
      "cat": "Cultural"
    },
    "oferta/civicas": {
      "parent": "oferta",
      "id": "civicas",
      "title": "Cívica",
      "kind": "filtro",
      "cat": "Cívica"
    },
    "oferta/academicas": {
      "parent": "oferta",
      "id": "academicas",
      "title": "Académica",
      "kind": "filtro",
      "cat": "Académica"
    },
    "oferta/otra-categoria": {
      "parent": "oferta",
      "id": "otra-categoria",
      "title": "Otra categoría",
      "kind": "filtro",
      "cat": ""
    },
    "constancias/consultar": {
      "parent": "constancias",
      "id": "consultar",
      "title": "Consultar constancia",
      "kind": "consulta",
      "action": "constancia"
    },
    "eventos/futuros": {
      "parent": "eventos",
      "id": "futuros",
      "title": "futuros",
      "kind": "pestana",
      "action": "eventos"
    },
    "eventos/presentes": {
      "parent": "eventos",
      "id": "presentes",
      "title": "presentes",
      "kind": "pestana",
      "action": "eventos"
    },
    "eventos/pasados": {
      "parent": "eventos",
      "id": "pasados",
      "title": "pasados",
      "kind": "pestana",
      "action": "eventos"
    }
  },
  "administracion": {
    "usuarios/registrar": {
      "parent": "usuarios",
      "id": "registrar",
      "title": "Registrar cuenta",
      "kind": "editor",
      "action": "registrar"
    },
    "usuarios/editar-rol": {
      "parent": "usuarios",
      "id": "editar-rol",
      "title": "Cambiar rol",
      "kind": "editor",
      "action": "editar-rol"
    },
    "usuarios/correo": {
      "parent": "usuarios",
      "id": "correo",
      "title": "Cambiar correo",
      "kind": "editor",
      "action": "correo"
    },
    "usuarios/restablecer": {
      "parent": "usuarios",
      "id": "restablecer",
      "title": "Restablecer contraseña",
      "kind": "editor",
      "action": "restablecer"
    },
    "usuarios/relevo": {
      "parent": "usuarios",
      "id": "relevo",
      "title": "Relevo de cuenta",
      "kind": "editor",
      "action": "relevo"
    },
    "activacion/ventana": {
      "parent": "activacion",
      "id": "ventana",
      "title": "Periodo de inscripciones",
      "kind": "pestana",
      "action": "activacion"
    },
    "activacion/padron": {
      "parent": "activacion",
      "id": "padron",
      "title": "Padrón institucional",
      "kind": "pestana",
      "action": "activacion"
    },
    "activacion/sin-control": {
      "parent": "activacion",
      "id": "sin-control",
      "title": "Acceso sin número de control",
      "kind": "pestana",
      "action": "activacion"
    }
  },
  "secretaria": {
    "padron/registrar": {
      "parent": "padron",
      "id": "registrar",
      "title": "Registrar estudiante",
      "kind": "dialogo",
      "action": "estudiante"
    },
    "padron/editar": {
      "parent": "padron",
      "id": "editar",
      "title": "Modificar estudiante",
      "kind": "dialogo",
      "action": "estudiante"
    }
  },
  "docente": {
    "inventario/solicitar": {
      "parent": "inventario",
      "id": "solicitar",
      "title": "Solicitar material",
      "kind": "dialogo",
      "action": "solicitar"
    },
    "inventario/devolver": {
      "parent": "inventario",
      "id": "devolver",
      "title": "Solicitar devolución",
      "kind": "dialogo",
      "action": "devolver"
    }
  }
});
