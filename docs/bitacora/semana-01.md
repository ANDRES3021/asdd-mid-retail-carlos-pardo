# Bitácora · Semana 1

| Dato     | Valor                 |
| -------- | --------------------- |
| Aprendiz | Carlos Andres Pardo   |
| Dominio  | Retail (ShopCore)     |
| Fechas   | 17 al 20 de noviembre |
| Rama     | `semana-01`           |

## Entradas de delegación

### Entrada 1

- **Fecha:** 23 de diciembre de 2026
- **Qué delegué:** los requerimientos funcionales y no funcionales, a partir de los documentos del curso y sin limitarse a la cantidad mínima de la guía.
- **Cómo lo verifiqué:** con una comprobación que hizo el agente sobre los archivos: 83 RF que empiezan por "El sistema debe", con las diez CAP cubiertas, y 29 RNF con métrica en ocho categorías de ISO/IEC 25010. La tabla final de `RNF.md` relaciona cada cifra de "Expectativas operativas" con su RNF.
- **Qué corregí:** nada en el contenido. Lo que la iniciativa no aclara quedó como pregunta en `supuestos.md`.

### Entrada 2

- **Fecha:** 23 de diciembre de 2026
- **Qué delegué:** la creación de la rama `semana-01` y los commits convencionales.
- **Cómo lo verifiqué:** con el resumen de los commits que entregó el agente, donde aparecía él como coautor.
- **Qué corregí:** el agente había agregado una línea `Co-Authored-By` con su nombre en los cinco commits. Le pedí quitarla, dejar la regla en `CLAUDE.md` y crear un hook que lo impida. Los commits quedaron solo a mi nombre y el hook `.claude/hooks/bloquear-coautoria.js` bloquea un nuevo intento.

### Entrada 3

- **Fecha:** 23 de diciembre de 2026
- **Qué delegué:** el glosario del dominio, con la misma estructura del que tenía para seguros.
- **Cómo lo verifiqué:** le pregunté al agente si el término "cajero" estaba en el documento. Aparecía como actor en la iniciativa, pero no tenía fila en el glosario.
- **Qué corregí:** le pedí agregar "Cajero" con su definición y sus CAP. El glosario pasó de 25 a 26 términos.

### Entrada 4

- **Fecha:** 23 de diciembre de 2026
- **Qué delegué:** el `CLAUDE.md` de retail, basado en el de seguros.
- **Cómo lo verifiqué:** el agente contrastó actores, cifras e IDs con la iniciativa y avisó que Java 25 venía del ejemplo de seguros y no de los documentos de retail.
- **Qué corregí:** confirmé que retail usa el mismo Java de seguros. También se actualizaron las frases que decían que las dudas estaban al final de `RF.md`, porque ahora están en `supuestos.md`.

## Afirmaciones del agente contrastadas

El contraste se hizo con apoyo del agente, comparando cada afirmación con el documento de dominio.

| #   | Afirmación del agente | Dónde lo dice la iniciativa | Resultado | Qué dice realmente la iniciativa |
| --- | --------------------- | --------------------------- | --------- | -------------------------------- |
| 1   | El supervisor es el único que procesa devoluciones (`CLAUDE.md`, sección 2). | CAP-04 | Correcta | "Solo el supervisor procesa devoluciones, totales o de algunos productos de la venta". |
| 2   | 100 puntos equivalen a 1 dólar y el mínimo canjeable es 100 (`CLAUDE.md`, sección 1). | CAP-05 | Correcta | "100 puntos equivalen a 1 dólar y 100 es el mínimo canjeable". |
| 3   | Si el banco tarda más de 2 segundos, la venta continúa sin esperarlo (`CLAUDE.md`, sección 3). | CAP-08 y expectativas operativas | Correcta | "Si el banco tarda más de 2 segundos, la venta continúa sin esperarlo". |
| 4   | El administrador también recibe las alertas de stock (`CLAUDE.md`, sección 2). | CAP-02 | Correcta | Cuando el stock cae por debajo del umbral, "el supervisor y el administrador reciben una alerta por correo". |
| 5   | Una de las dudas pendientes de respuesta del negocio es la "duplicidad de pólizas" (resumen de pendientes en el chat). | No lo dice | Incorrecta | La iniciativa de ShopCore no menciona pólizas: el agente mezcló un concepto del dominio de seguros. |
| 6   | La cuenta se bloquea tras 5 intentos fallidos seguidos (RF-80). | CAP-10 | Correcta | "La cuenta se bloquea tras 5 intentos fallidos seguidos". |
