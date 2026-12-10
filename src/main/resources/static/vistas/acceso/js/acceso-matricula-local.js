/*
 * SGAE | DOCUMENTACIÓN DE MANTENIMIENTO UI13.42 — REVISIÓN INTEGRAL
 * ARCHIVO: src/main/resources/static/vistas/acceso/js/acceso-matricula-local.js
 * PARA QUÉ SIRVE: Acciones de acceso: acceso matricula local. Los nombres, llamadas y controles se obtuvieron del archivo.
 * CÓMO EDITAR SIN DAÑARLO: Para cambiar un mensaje, cambie solo el texto entre comillas. Para cambiar una acción, siga las llamadas y el control HTML; no cambie rutas, nombres de campos, permisos ni validaciones sin revisar Java y las pruebas. No use datos personales para probar.
 * 1. Abra la carpeta sgae en VS Code. 2. Pulse Ctrl+G y escriba la línea indicada. 3. Confirme el nombre antes de editar.
 * 4. Guarde una copia. 5. Cambie una cosa. 6. Guarde con Ctrl+S y pruebe localmente. 7. Si falla, deshaga el cambio.
 * Si otro archivo se indica con :línea, pulse Ctrl+P y pegue la ruta completa. Al editar, regenere el localizador.
 * MAPA DE ESTE ARCHIVO (las líneas corresponden a esta entrega; las llamadas listadas no garantizan ejecución):
 * L35–105 | Función iniciar | Operación identificada por su declaración; las entradas y llamadas ayudan a entenderla. | Entradas: | llamadas: document.getElementById, (habilitado?abrir:document.getElementById('login-user')).focus, fetch, r.json, mostrarCuenta, abrir.addEventListener, consultarEstado, document.getElementById('login-user').focus, entrada.focus, volver.addEventListener, form.addEventListener, e.preventDefault | controles/rutas: acceso-matricula-local, acceso-con-cuenta, abrir-matricula-local, volver-acceso-cuenta, acceso-matricula-estado-aviso, form-matricula-local, matricula-local-aviso, matricula-local-entrar, matricula-local, login-user, /api/acceso-matricula/estado, click | Buscar también: src/main/resources/static/vistas/acceso/index.html:683 (Botón); src/main/resources/static/vistas/acceso/index.html:683 (HTML); src/main/resources/static/vistas/acceso/index.html:699 (HTML)
 * L36 | Control acceso-matricula-local | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:699 (Control); src/main/resources/static/vistas/acceso/index.html:699 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:449 (Control)
 * L37 | Control acceso-con-cuenta | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:710 (Control); src/main/resources/static/vistas/acceso/index.html:710 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:460 (Control)
 * L38 | Control abrir-matricula-local | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:683 (HTML); src/main/resources/static/vistas/acceso/index.html:683 (Botón); src/main/resources/static/vistas/acceso/page-guest-catalog.html:433 (Botón)
 * L39 | Control volver-acceso-cuenta | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:700 (HTML); src/main/resources/static/vistas/acceso/index.html:700 (Botón); src/main/resources/static/vistas/acceso/page-guest-catalog.html:450 (Botón)
 * L40 | Control acceso-matricula-estado-aviso | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:712 (HTML); src/main/resources/static/vistas/acceso/index.html:712 (Control); src/main/resources/static/vistas/acceso/page-guest-catalog.html:462 (Control)
 * L41 | Control form-matricula-local | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:703 (Control); src/main/resources/static/vistas/acceso/index.html:703 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:453 (Control)
 * L42 | Control matricula-local-aviso | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:706 (Control); src/main/resources/static/vistas/acceso/index.html:706 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:456 (Control)
 * L43 | Control matricula-local-entrar | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:707 (Botón); src/main/resources/static/vistas/acceso/index.html:707 (HTML); src/main/resources/static/vistas/acceso/page-guest-catalog.html:457 (Botón)
 * L44 | Control matricula-local | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:705 (HTML); src/main/resources/static/vistas/acceso/index.html:705 (Campo); src/main/resources/static/vistas/acceso/page-guest-catalog.html:455 (HTML)
 * L50–54 | Función mostrarCuenta | Prepara o actualiza lo que se muestra en pantalla. | Entradas: enfocar | llamadas: (habilitado?abrir:document.getElementById('login-user')).focus, document.getElementById | controles/rutas: login-user | Buscar también: src/main/resources/static/vistas/acceso/index.html:720 (HTML); src/main/resources/static/vistas/acceso/index.html:720 (Campo); src/main/resources/static/vistas/acceso/js/activacion.js:85 (Uso en JS)
 * L53 | Control login-user | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:720 (HTML); src/main/resources/static/vistas/acceso/index.html:720 (Campo); src/main/resources/static/vistas/acceso/js/activacion.js:85 (Uso en JS)
 * L57–71 | Función consultarEstado | Consulta o prepara información; revise el origen y lo que devuelve. | Entradas: | llamadas: fetch, r.json, mostrarCuenta | controles/rutas: /api/acceso-matricula/estado
 * L61 | Ruta /api/acceso-matricula/estado | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AccesoMatriculaLocalController.java:102 (Ruta Java Get)
 * L77 | Control login-user | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:720 (HTML); src/main/resources/static/vistas/acceso/index.html:720 (Campo); src/main/resources/static/vistas/acceso/js/activacion.js:85 (Uso en JS)
 * L80 | Control login-password | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:728 (HTML); src/main/resources/static/vistas/acceso/index.html:728 (Campo); src/main/resources/static/vistas/acceso/js/secciones/02-show-screen.js:287 (Control)
 * L93 | Ruta /api/acceso-matricula/entrar | Solicitud al servidor; mantenga los nombres y datos acordados. | Buscar también: src/main/java/sgae/modulos/autenticacion/AccesoMatriculaLocalController.java:141 (Ruta Java Post)
 * L103 | Control screen-login | Localiza este elemento en el documento HTML. | Buscar también: src/main/resources/static/vistas/acceso/index.html:681 (Control); src/main/resources/static/vistas/acceso/index.html:681 (HTML); src/main/resources/static/vistas/acceso/js/autoregistro.js:38 (Uso en JS)
 */

// V20.30.13 UI1: navegación entre acceso con cuenta y nuevo ingreso.
// No cambia permisos ni autenticación: el servidor decide si la matrícula puede entrar.
(() => {
    // GUÍA: Prepara el módulo al comenzar: revisar el orden de carga y las dependencias que se inicializan aquí.
    // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
    async function iniciar() {
        const panel=document.getElementById('acceso-matricula-local');
        const cuenta=document.getElementById('acceso-con-cuenta');
        const abrir=document.getElementById('abrir-matricula-local');
        const volver=document.getElementById('volver-acceso-cuenta');
        const estadoAviso=document.getElementById('acceso-matricula-estado-aviso');
        const form=document.getElementById('form-matricula-local');
        const aviso=document.getElementById('matricula-local-aviso');
        const boton=document.getElementById('matricula-local-entrar');
        const entrada=document.getElementById('matricula-local');
        let habilitado=false, consultando=false, ocupado=false;
        // La pantalla principal siempre comienza con el formulario tradicional.
        // GUÍA: Prepara la presentación de cuenta. Los cambios visuales deben respetar identificadores y datos recibidos.
        // Busca elementos: login-user.
        // Entradas: enfocar=false.
        function mostrarCuenta(enfocar=false) {
            panel.hidden=true; cuenta.hidden=false; abrir.hidden=!habilitado;
            entrada.value=''; aviso.textContent='';
            if(enfocar) (habilitado?abrir:document.getElementById('login-user')).focus();
        }
        // GUÍA: Consulta o preparación de consultar estado. Revisar los criterios de selección y el resultado que usa la función llamadora.
        // Es async: puede esperar operaciones mediante await. Utiliza fetch para comunicarse por HTTP.
        async function consultarEstado() {
            if(consultando||ocupado)return;
            consultando=true;
            try {
                const r=await fetch('/api/acceso-matricula/estado',{cache:'no-store',credentials:'same-origin'});
                habilitado=r.ok&&(await r.json()).habilitado===true;
            } catch {habilitado=false;}
            finally {consultando=false;}
            if(!habilitado&&!panel.hidden){
                mostrarCuenta(true);
                estadoAviso.textContent='El acceso de nuevo ingreso ya no está disponible en esta conexión.';
                estadoAviso.hidden=false;
            }
            abrir.hidden=!habilitado||!panel.hidden;
        }
        abrir.addEventListener('click',async()=>{
            if(consultando||ocupado)return;
            abrir.disabled=true;
            await consultarEstado();
            abrir.disabled=false;
            if(!habilitado){estadoAviso.textContent='El acceso de nuevo ingreso no está disponible.';estadoAviso.hidden=false;document.getElementById('login-user').focus();return;}
            estadoAviso.hidden=true;
            // No conservar una contraseña escrita al cambiar de modalidad.
            document.getElementById('login-password').value='';
            cuenta.hidden=true; panel.hidden=false; abrir.hidden=true;
            entrada.focus();
        });
        volver.addEventListener('click',()=>{if(!ocupado){mostrarCuenta(true);consultarEstado();}});
        form.addEventListener('submit',async e=>{
            e.preventDefault();
            if(panel.hidden||!habilitado||ocupado||consultando)return;
            aviso.textContent='';
            const identificador=entrada.value.trim();
            if(!/^[A-Za-z0-9][A-Za-z0-9-]{0,29}$/.test(identificador)){aviso.textContent='Escribe una matrícula válida.';return;}
            ocupado=true; boton.disabled=true; volver.disabled=true;
            try {
                const r=await fetch('/api/acceso-matricula/entrar',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({identificador})});
                const d=await r.json().catch(()=>({}));
                if(!r.ok)throw new Error(d.mensaje||'No se pudo abrir el portal.');
                window.location.assign('/alumno.html');
            } catch(err){aviso.textContent=err.message;ocupado=false;boton.disabled=false;volver.disabled=false;}
        });
        // Si Jefatura cierra la ventana con la página abierta, se actualiza la disponibilidad.
        // El backend vuelve a comprobar todas las condiciones en cada inscripción.
        window.addEventListener('focus',consultarEstado);
        window.addEventListener('pageshow',e=>{if(e.persisted)consultarEstado();});
        window.setInterval(()=>{if(!document.hidden&&!document.getElementById('screen-login').classList.contains('hidden'))return consultarEstado();},30000);
        await consultarEstado();
    }
    SGAEVistaHTML.alListo(iniciar);
})();
