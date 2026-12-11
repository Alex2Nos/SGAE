// [BÁSICO] Código de docente que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/docente/js/navegacion/menu.js.md



(function (root) {
 'use strict';
 const GRUPOS=[
  {
    "nombre": "DOCENCIA",
    "items": [
      {


      "id": "alumnos",
        "etiqueta": "Mis estudiantes y asistencia"
      },
      {


      "id": "rubrica",
        "etiqueta": "Mi rúbrica"
      },
      {


      "id": "evaluables",
        "etiqueta": "Actividades evaluables"
      },
      {


      "id": "calificaciones",
        "etiqueta": "Calificaciones"
      }
    ]
  },
  {
    "nombre": "EVENTOS",
    "items": [
      {


      "id": "eventos",
        "etiqueta": "Eventos y asistencia"
      }
    ]
  },
  {
    "nombre": "RECURSOS",
    "items": [
      {


      "id": "inventario",
        "etiqueta": "Mi inventario"
      }
    ]
  },
  {
    "nombre": "CUENTA",
    "items": [
      {


      "id": "cuenta",
        "etiqueta": "Mi cuenta"
      }
    ]
  }
];
 let instancia=null;
 root.SGAEDocenteMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
iniciar(alSeleccionar,inventarioHabilitado=false){
   const visibles=GRUPOS.map(g=>({...g,items:g.items.filter(i=>inventarioHabilitado||i.id!=='inventario')})).filter(g=>g.items.length);
   if(!root.SGAENavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGAENavegacion.montar({
     origen:'/vistas/docente/js/navegacion/menu.js',contenedor:'#docente-nav',grupos:visibles,atributo:'data-section',activo:'alumnos',
     alSeleccionar
   });
   return instancia;
  },
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
