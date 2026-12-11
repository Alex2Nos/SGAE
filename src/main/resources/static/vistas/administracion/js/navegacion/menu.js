// [BÁSICO] Código de administracion que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/administracion/js/navegacion/menu.js.md



(function (root) {
 'use strict';
 const GRUPOS=[
  {
    "nombre": "Accesos",
    "items": [
      {


      "id": "usuarios",
        "etiqueta": "Cuentas y accesos"
      },
      {


      "id": "activacion",
        "etiqueta": "Periodo de inscripciones"
      },
      {


      "id": "permisos",
        "etiqueta": "Roles y permisos"
      }
    ]
  },
  {
    "nombre": "Auditoría",
    "items": [
      {


      "id": "bitacora",
        "etiqueta": "Bitácora"
      }
    ]
  },
  {
    "nombre": "Servidor",
    "items": [
      {


      "id": "estado",
        "etiqueta": "Estado del sistema"
      },
      {"id": "servicios", "etiqueta": "Estado de servicios"},
      {


      "id": "respaldos",
        "etiqueta": "Respaldos"
      }
    ]
  },
  {
    "nombre": "Personal",
    "items": [
      {


      "id": "cuenta",
        "etiqueta": "Mi cuenta"
      }
    ]
  }
];
 let instancia=null;
 root.SGAEAdminMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
iniciar(alSeleccionar){
   if(!root.SGAENavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGAENavegacion.montar({
     origen:'/vistas/administracion/js/navegacion/menu.js',contenedor:'#admin-nav',grupos:GRUPOS,atributo:'data-section',activo:'usuarios',
     alSeleccionar
   });
   return instancia;
  },
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
