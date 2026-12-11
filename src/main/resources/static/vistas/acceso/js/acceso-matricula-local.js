// [BÁSICO] Código de acceso que gestiona acciones y datos en el navegador. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/resources/static/vistas/acceso/js/acceso-matricula-local.js.md

// [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
(() => {
    // [BÁSICO] Función/método iniciar: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    async function iniciar() {
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const panel=document.getElementById('acceso-matricula-local');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const cuenta=document.getElementById('acceso-con-cuenta');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const abrir=document.getElementById('abrir-matricula-local');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const volver=document.getElementById('volver-acceso-cuenta');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const estadoAviso=document.getElementById('acceso-matricula-estado-aviso');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const form=document.getElementById('form-matricula-local');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const aviso=document.getElementById('matricula-local-aviso');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const boton=document.getElementById('matricula-local-entrar');
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        const entrada=document.getElementById('matricula-local');
        // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
        let habilitado=false, consultando=false, ocupado=false;
        // [BÁSICO] Función/método mostrarCuenta: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
        function mostrarCuenta(enfocar=false) {
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            panel.hidden=true; cuenta.hidden=false; abrir.hidden=!habilitado;
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            entrada.value=''; aviso.textContent='';
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(enfocar) (habilitado?abrir:document.getElementById('login-user')).focus();
        }
        // [BÁSICO] Función/método consultarEstado: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
        async function consultarEstado() {
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(consultando||ocupado)return;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            consultando=true;
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try {
                // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const r=await fetch('/api/acceso-matricula/estado',{cache:'no-store',credentials:'same-origin'});
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                habilitado=r.ok&&(await r.json()).habilitado===true;
            } catch {habilitado=false;}
            finally {consultando=false;}
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
            if(!habilitado&&!panel.hidden){
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                mostrarCuenta(true);
                // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
                estadoAviso.textContent='El acceso de nuevo ingreso ya no está disponible en esta conexión.';
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                estadoAviso.hidden=false;
            }
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            abrir.hidden=!habilitado||!panel.hidden;
        }
        // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
        abrir.addEventListener('click',async()=>{
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(consultando||ocupado)return;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            abrir.disabled=true;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            await consultarEstado();
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            abrir.disabled=false;
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó…
            if(!habilitado){estadoAviso.textContent='El acceso de nuevo ingreso no está disponible.';estadoAviso.hidden=false;document.getElementById('login-user').focus();return;}
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            estadoAviso.hidden=true;
            // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [PELIGRO - NO TOCAR] Puede intervenir en validación, sesión, permisos o seguridad. No elimines estas comprobaciones.
            document.getElementById('login-password').value='';
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            cuenta.hidden=true; panel.hidden=false; abrir.hidden=true;
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            entrada.focus();
        });
        // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        volver.addEventListener('click',()=>{if(!ocupado){mostrarCuenta(true);consultarEstado();}});
        // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
        form.addEventListener('submit',async e=>{
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            e.preventDefault();
            // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(panel.hidden||!habilitado||ocupado||consultando)return;
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control.
            aviso.textContent='';
            // [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
            const identificador=entrada.value.trim();
            // [TEXTO VISIBLE] Hay un texto o botón generado desde código; cambia solo el texto visible, no la función ni el dato de control. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
            if(!/^[A-Za-z0-9][A-Za-z0-9-]{0,29}$/.test(identificador)){aviso.textContent='Escribe una matrícula válida.';return;}
            // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
            ocupado=true; boton.disabled=true; volver.disabled=true;
            // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
            try {
                // [PRO] Solicita datos o envía una acción al servidor. await espera la respuesta. No cambies la ruta ni el método sin comprobar el controlador. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const r=await fetch('/api/acceso-matricula/entrar',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json'},body:JSON.stringify({identificador})});
                // [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos. [BÁSICO] Prepara un valor; se reutiliza en las instrucciones siguientes.
                const d=await r.json().catch(()=>({}));
                // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
                if(!r.ok)throw new Error(d.mensaje||'No se pudo abrir el portal.');
                // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
                window.location.assign('/alumno.html');
            } catch(err){aviso.textContent=err.message;ocupado=false;boton.disabled=false;volver.disabled=false;}
        });
        // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento.
        window.addEventListener('focus',consultarEstado);
        // [LÓGICA] Asocia una acción a un evento (clic, envío, cambio o escritura). El código se ejecuta cuando ocurre ese evento. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación.
        window.addEventListener('pageshow',e=>{if(e.persisted)consultarEstado();});
        // [BOTÓN/ID] Busca un elemento HTML por su identificador o selector; el nombre debe coincidir con el archivo HTML. [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        window.setInterval(()=>{if(!document.hidden&&!document.getElementById('screen-login').classList.contains('hidden'))return consultarEstado();},30000);
        // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
        await consultarEstado();
    }
    // [BÁSICO] Instrucción expressionstatement: realiza el paso que aparece en esta línea dentro del bloque.
    SGAEVistaHTML.alListo(iniciar);
})();
