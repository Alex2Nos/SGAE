// [BÁSICO] Código de común del servidor que ejecuta métodos del servidor o pruebas. Ficha completa de estudio: docs/aprende-desde-cero/archivos/src/main/java/sgae/comun/validacion/ClaveBcrypt.java.md
package sgae.comun.validacion;

// [BÁSICO] Clase ClaveBcrypt: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
public final class ClaveBcrypt {
    // [BÁSICO] Función/método <init>: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada.
    private ClaveBcrypt() {}
    // [BÁSICO] Función/método longitudAdmitida: conjunto de instrucciones que se ejecutan cuando se llama. Los parámetros son datos de entrada. [BÁSICO] Prepara un valor llamado longitudAdmitida; se reutiliza en las instrucciones siguientes.
    public static boolean longitudAdmitida(String valor) {
        // [BÁSICO] Devuelve el resultado al código que llamó al bloque; un return anticipado evita ejecutar lo que sigue.
        return valor!=null && valor.getBytes(java.nio.charset.StandardCharsets.UTF_8).length<=72;
    }
}
