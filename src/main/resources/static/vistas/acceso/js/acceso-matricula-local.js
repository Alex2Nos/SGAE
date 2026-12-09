/*
 * GUÍA SGCC UI13.39 | Módulo JavaScript de Acceso e Invitados: acceso matricula local. Contiene las funciones de interacción y preparación de datos descritas debajo.
 * Ubicación: src/main/resources/static/vistas/acceso/js/acceso-matricula-local.js
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * JavaScript se ejecuta en el navegador. Para cambiar diseño usa HTML/CSS; no reemplaza los permisos de Java. Conserva id, name, data-* y rutas.
 * Puntos de entrada: iniciar, mostrarCuenta, consultarEstado.
 * Segmentos API: /api/acceso-matricula/estado, /api/acceso-matricula/entrar.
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
    SGCCVistaHTML.alListo(iniciar);
})();
