// [BÁSICO] Código de jefatura que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/jefatura/js/navegacion/menu.js.md



(function (root) {
 'use strict';
 const GRUPOS=[
  {
    "nombre": "SUPERVISIÓN",
    "items": [
      {


      "id": "inicio",
        "etiqueta": "Inicio"
      },
      {


      "id": "reportes-vivo",
        "etiqueta": "Reportes del periodo"
      }
    ]
  },
  {
    "nombre": "OFERTA",
    "items": [
      {


      "id": "actividades",
        "etiqueta": "Actividades"
      },
      {


      "id": "grupos",
        "etiqueta": "Grupos y cupos"
      },
      {


      "id": "periodos",
        "etiqueta": "Periodos escolares"
      },
      {


      "id": "horarios-lugares",
        "etiqueta": "Horarios y lugares"
      },
      {


      "id": "turnos",
        "etiqueta": "Turnos"
      },
      {


      "id": "categorias",
        "etiqueta": "Categorías"
      },
      {


      "id": "lugares",
        "etiqueta": "Lugares internos"
      },
      {


      "id": "planteles",
        "etiqueta": "Lugares externos"
      },
      {


      "id": "eventos",
        "etiqueta": "Eventos"
      }
    ]
  },
  {
    "nombre": "INVENTARIO",
    "items": [
      {


      "id": "inventario",
        "etiqueta": "Inventario / Artículos"
      }
    ]
  },
  {
    "nombre": "ESTUDIANTES",
    "items": [
      {


      "id": "alumnos",
        "etiqueta": "Estudiantes"
      },
      {


      "id": "altas-masivas",
        "etiqueta": "Importación masiva y cuentas"
      },
      {


      "id": "ventana-cuentas",
        "etiqueta": "Periodo de inscripciones"
      },
      {


      "id": "listas",
        "etiqueta": "Listas de estudiantes"
      }
    ]
  },
  {
    "nombre": "CONSTANCIAS",
    "items": [
      {


      "id": "creditos", "etiqueta": "Continuidad y créditos"
      }, {
      "id": "constancias",
        "etiqueta": "Constancias"
      },
      {


      "id": "historicas",
        "etiqueta": "Regularización histórica"
      },
      {


      "id": "exportar",
        "etiqueta": "Exportar a Excel / CSV"
      }
    ]
  },
  {
    "nombre": "PERSONAL",
    "items": [
      {


      "id": "docentes",
        "etiqueta": "Docentes y empleados"
      },
      {


      "id": "maestros",
        "etiqueta": "Gestión de Docentes"
      },
      {


      "id": "micuenta",
        "etiqueta": "Mis datos y seguridad"
      }
    ]
  }
];
 let instancia=null;
 root.SGAEJefaturaMenu=Object.freeze({
  grupos:GRUPOS,
  ids:Object.freeze(GRUPOS.flatMap(grupo=>grupo.items.map(item=>item.id))),
iniciar(alSeleccionar,inventarioHabilitado=false){
   const visibles=GRUPOS.map(g=>({...g,items:g.items.filter(i=>inventarioHabilitado||i.id!=='inventario')})).filter(g=>g.items.length);
   if(!root.SGAENavegacion)throw new Error('Falta /compartido/js/navegacion.js');
   instancia=root.SGAENavegacion.montar({
     origen:'/vistas/jefatura/js/navegacion/menu.js',contenedor:'#dept-nav',grupos:visibles,atributo:'data-view',activo:'inicio',
     alSeleccionar
   });
   return instancia;
  },
seleccionar(id){instancia?.seleccionar(id);},
  cerrar(){instancia?.cerrar();},
etiqueta(id){return GRUPOS.flatMap(g=>g.items).find(item=>item.id===id)?.etiqueta||id;}
 });
})(window);
