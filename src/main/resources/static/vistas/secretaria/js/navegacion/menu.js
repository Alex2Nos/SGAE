// [BÁSICO] Código de secretaria que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/secretaria/js/navegacion/menu.js.md



(function (root) {
 'use strict';
 const GRUPOS=[
  {
    "nombre": "CONSTANCIAS Y REVISIÓN",
    "items": [
      {


      "id": "creditos", "etiqueta": "Seguimiento de créditos"
      }, {
      "id": "constancias",
        "etiqueta": "Constancias"
      },
      {


      "id": "validaciones",
        "etiqueta": "Validación de información"
      },
      {


      "id": "listas",
        "etiqueta": "Listas por grupo"
      }
    ]
  },
  {
    "nombre": "ESTUDIANTES",
    "items": [
      {


      "id": "padron",
        "etiqueta": "Padrón completo"
      },
      {


      "id": "sin-inscripcion",
        "etiqueta": "Sin inscripción"
      }
    ]
  },
  {
    "nombre": "OFERTA Y REPORTES",
    "items": [
      {


      "id": "actividades",
        "etiqueta": "Actividades"
      },
      {


      "id": "exportar",
        "etiqueta": "Exportar reportes"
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
 root.SGAESecretariaMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
iniciar(alSeleccionar){
   if(!root.SGAENavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGAENavegacion.montar({
     origen:'/vistas/secretaria/js/navegacion/menu.js',contenedor:'#secretaria-nav',grupos:GRUPOS,atributo:'data-section',activo:'constancias',
     alSeleccionar
   });
   return instancia;
  },
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
