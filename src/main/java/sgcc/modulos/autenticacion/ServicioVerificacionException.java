/*
 * GUÍA SGCC UI13.39 | Clase o auxiliar ServicioVerificacionException del área Acceso, padrón y cuentas. Sus métodos y dependencias definen su responsabilidad concreta.
 * Ubicación: src/main/java/sgcc/modulos/autenticacion/ServicioVerificacionException.java
 * Empieza por buscar el nombre de la función o método con Ctrl+F. Consulta docs/mantenimiento/00_EMPEZAR.html (guía desde cero e índice de código).
 * Java se ejecuta en el servidor. Conserva permisos, validaciones, parámetros SQL y contratos de respuesta. Las notas antiguas son históricas, no instrucciones vigentes.
 * Puntos de entrada: Motivo, ServicioVerificacionException, motivo.
 */
/*
 * SGCC UI13.20 | DOCUMENTACIÓN VIGENTE (revisión de UI13.19).
 * ARCHIVO: src/main/java/sgcc/modulos/autenticacion/ServicioVerificacionException.java
 * ÁMBITO: Backend Java.
 * EDITAR: comportamiento del servidor, permisos, datos o reglas. Para textos/recuadros primero consulta el frontend; los metadatos de catálogos pueden definir etiquetas de formularios y tablas.
 * BUSCAR FUNCIONES/MÉTODOS: ServicioVerificacionException, motivo
 * GUÍA: docs/mantenimiento/00_EMPEZAR.html (funciones, controles y rutas).
 * Las notas con versiones previas describen su origen; no son instrucciones de instalación vigentes.
 * Después de editar: probar la pestaña afectada y las que comparten este archivo; no borrar validaciones.
 */
package sgcc.modulos.autenticacion;

/** V20.28.6: errores de verificación con textos públicos fijos. Nunca incluir secretos,
 * datos personales, respuestas del proveedor ni consultas SQL en estos mensajes. */
public final class ServicioVerificacionException extends IllegalStateException {
    public enum Motivo {
        CONFIGURACION("REG_CONFIG", "El registro no está disponible temporalmente. Comunícate con Actividades Extraescolares."),
        CORREO("REG_CORREO", "No fue posible enviar el código por correo. Intenta más tarde o comunícate con Actividades Extraescolares."),
        SMS("REG_SMS", "No fue posible enviar el código por SMS. Intenta más tarde o comunícate con Actividades Extraescolares. Si recibiste un correo, solicita ambos códigos nuevamente."),
        BASE("REG_BASE", "El registro no está disponible por un problema del sistema. Comunícate con Actividades Extraescolares."),
        // UI12: mensajes fijos, sin credenciales, direcciones ni respuestas del proveedor.
        REC_SMTP_CONFIG("REC_SMTP_CONFIG", "Falta configurar SMTP o el remitente. Consulta Estado de servicios."),
        REC_SMTP_AUTH("REC_SMTP_AUTH", "El servidor de correo rechazó la autenticación. Revisa el usuario y la contraseña de aplicación."),
        REC_SMTP_ENVIO("REC_SMTP_ENVIO", "No se pudo enviar el código. Revisa Estado de servicios, la red y el proveedor de correo."),
        REC_URL("REC_URL", "La URL pública debe usar HTTPS fuera de localhost. Revisa SGCC_PUBLIC_URL."),
        REC_SECRETO("REC_SECRETO", "Falta configurar el secreto de recuperación de al menos 32 caracteres.");
        public final String codigo, mensaje;
        // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
        // Entradas: String codigo, String mensaje.
        Motivo(String codigo,String mensaje){this.codigo=codigo;this.mensaje=mensaje;}
    }
    private final Motivo motivo;
    // GUÍA: Constructor: prepara una instancia de la clase y recibe las dependencias o valores necesarios para utilizarla.
    // Entradas: Motivo motivo.
    public ServicioVerificacionException(Motivo motivo){super(motivo.mensaje);this.motivo=motivo;}
    public Motivo motivo(){return motivo;}
}
