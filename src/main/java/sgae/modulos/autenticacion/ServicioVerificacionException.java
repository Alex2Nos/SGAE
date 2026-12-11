// [BÁSICO] Código de Java / autenticacion que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/autenticacion/ServicioVerificacionException.java.md
package sgae.modulos.autenticacion;

// [BÁSICO] Clase ServicioVerificacionException: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class ServicioVerificacionException extends IllegalStateException {
    // [BÁSICO] Función/método Motivo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public enum Motivo {
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        CONFIGURACION("REG_CONFIG", "El registro no está disponible temporalmente. Comunícate con Actividades Extraescolares."),
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        CORREO("REG_CORREO", "No fue posible enviar el código por correo. Intenta más tarde o comunícate con Actividades Extraescolares."),
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        SMS("REG_SMS", "No fue posible enviar el código por SMS. Intenta más tarde o comunícate con Actividades Extraescolares. Si recibiste un correo, solicita ambos códigos nuevamente."),
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        BASE("REG_BASE", "El registro no está disponible por un problema del sistema. Comunícate con Actividades Extraescolares."),
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        REC_SMTP_CONFIG("REC_SMTP_CONFIG", "Falta configurar SMTP o el remitente. Consulta Estado de servicios."),
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        REC_SMTP_AUTH("REC_SMTP_AUTH", "El servidor de correo rechazó la autenticación. Revisa el usuario y la contraseña de aplicación."),
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        REC_SMTP_ENVIO("REC_SMTP_ENVIO", "No se pudo enviar el código. Revisa Estado de servicios, la red y el proveedor de correo."),
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        REC_URL("REC_URL", "La URL pública debe usar HTTPS fuera de localhost. Revisa SGCC_PUBLIC_URL."),
        // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
        REC_SECRETO("REC_SECRETO", "Falta configurar el secreto de recuperación de al menos 32 caracteres.");
        // [BÁSICO] Prepara un valor llamado codigo; se reutiliza en las instrucciones siguientes.
        public final String codigo, mensaje;
        // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado <init>; se reutiliza en las instrucciones siguientes.
        Motivo(String codigo,String mensaje){this.codigo=codigo;this.mensaje=mensaje;}
    }
    // [BÁSICO] Instrucción variable: realiza el paso que aparece en esta línea dentro del bloque.
    private final Motivo motivo;
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public ServicioVerificacionException(Motivo motivo){super(motivo.mensaje);this.motivo=motivo;}
    // [BÁSICO] Función/método motivo: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
    public Motivo motivo(){return motivo;}
}
