// [BÁSICO] Código de Java / jefatura que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/modulos/jefatura/BloqueoHorario.java.md
package sgae.modulos.jefatura;

// [BÁSICO] Clase BloqueoHorario: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class BloqueoHorario {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private BloqueoHorario() {}
    // [BÁSICO] Función/método bloquearCambios: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    public static void bloquearCambios(sgae.comun.persistencia.SqlRepository sql) {
        // [PRO] Ejecuta una operación de base de datos; los signos de interrogación son valores enviados por separado. Revisa la consulta y su orden de parámetros. [BÁSICO] Prepara un valor llamado resultado; se reutiliza en las instrucciones siguientes.
        Integer resultado=sql.queryForObject("""
            DECLARE @resultado int;
            EXEC @resultado=sys.sp_getapplock @Resource=N'SGCC_HORARIOS_V20303',
                @LockMode=N'Exclusive',@LockOwner=N'Transaction',@LockTimeout=5000;
            SELECT @resultado;
            """,Integer.class);
        // [LÓGICA] Condición: decide qué camino seguir según el valor comprobado. No borres el filtro o la validación. [LÓGICA] Maneja errores o controla la finalización de una operación; conserva el manejo de fallos.
        if(resultado==null||resultado<0)throw new IllegalArgumentException("Otro cambio de horario está en curso. Vuelve a intentarlo.");
    }

}
