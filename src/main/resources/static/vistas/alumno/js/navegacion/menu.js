// [BÁSICO] Código de alumno que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/alumno/js/navegacion/menu.js.md



(function (root) {
 'use strict';
 const GRUPOS=[
  {
    "nombre": "MI PORTAL",
    "items": [
      {


      "id": "oferta",
        "etiqueta": "Oferta de actividades",
        "htmlId": "nav-oferta"
      },
      {


      "id": "inscripciones",
        "etiqueta": "Mis inscripciones",
        "htmlId": "nav-inscripciones"
      },
      {


      "id": "creditos", "etiqueta": "Mis créditos complementarios", "htmlId": "nav-creditos"
      }, {
      "id": "historial",
        "etiqueta": "Mi historial",
        "htmlId": "nav-historial"
      },
      {


      "id": "constancias",
        "etiqueta": "Constancias históricas",
        "htmlId": "nav-constancias"
      },
      {


      "id": "eventos",
        "etiqueta": "Eventos",
        "htmlId": "nav-eventos"
      },
      {


      "id": "avisos",
        "etiqueta": "Avisos de actividades",
        "htmlId": "nav-avisos",
        "contadorId": "avisos-count"
      }
    ]
  },
  {
    "nombre": "CUENTA",
    "items": [
      {


      "id": "mis-datos",
        "etiqueta": "Mis datos",
        "htmlId": "nav-mis-datos"
      },
      {
      "id": "cuenta",
        "etiqueta": "Mi cuenta",
        "htmlId": "nav-cuenta"
      }
    ]
  }
];
 let instancia=null;
 root.SGAEAlumnoMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
iniciar(alSeleccionar){
   if(!root.SGAENavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGAENavegacion.montar({
     origen:'/vistas/alumno/js/navegacion/menu.js',contenedor:'#alumno-nav',grupos:GRUPOS,atributo:'data-section',activo:'oferta',
     alSeleccionar
   });
   return instancia;
  },
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
