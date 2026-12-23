# Requerimientos no funcionales · ShopCore (Retail)

Son 29 requerimientos y cubren las ocho características de ISO/IEC 25010 (versión 2011). Cada métrica tiene cifra, unidad y condición. Los tiempos, volúmenes y límites salen de la iniciativa sin cambios; las metas de 0 y 100 % expresan como prueba una regla del negocio o una protección que la iniciativa pide sin cifra.

| ID | Requerimiento | Categoría ISO/IEC 25010 | Métrica | CAP |
|---|---|---|---|---|
| RNF-01 | El sistema debe responder con rapidez las consultas con el volumen completo de datos. | Eficiencia de desempeño | El 95 % de las lecturas responde en menos de 300 ms con al menos 1.000.000 de registros entre productos, ventas y clientes. | CAP-01, CAP-02, CAP-05 |
| RNF-02 | El sistema debe atender sin degradación a los usuarios que consultan catálogo e inventario al mismo tiempo. | Eficiencia de desempeño | Con 500 usuarios simultáneos, el 95 % de las lecturas sigue por debajo de 300 ms. | CAP-01, CAP-02 |
| RNF-03 | El sistema debe responder con rapidez las solicitudes de los bancos aliados. | Eficiencia de desempeño | Cada respuesta tarda menos de 500 ms con 100 solicitudes por segundo. | CAP-07, CAP-09 |
| RNF-04 | El sistema debe continuar la venta aunque el banco aliado no responda. | Fiabilidad | La espera máxima por el banco es de 2 segundos. El 100 % de las ventas continúa cuando el banco tarda más, falla o no está disponible. | CAP-08 |
| RNF-05 | El sistema debe evitar que dos cajeros vendan la misma última unidad. | Fiabilidad | 0 unidades vendidas por encima del stock cuando dos cajeros confirman a la vez la venta de la última unidad. | CAP-03 |
| RNF-06 | El sistema debe conservar todos los movimientos de inventario simultáneos. | Fiabilidad | 0 movimientos perdidos cuando dos supervisores ajustan el mismo producto al mismo tiempo. | CAP-02 |
| RNF-07 | El sistema debe mantener consistentes los saldos de puntos. | Fiabilidad | 0 puntos de diferencia entre el saldo y la suma de sus acumulaciones, canjes y reversiones, tras operaciones simultáneas sobre el mismo cliente. | CAP-03, CAP-04, CAP-05, CAP-09 |
| RNF-08 | El sistema debe retomar una campaña interrumpida sin repetir envíos. | Fiabilidad | 0 correos repetidos a un mismo cliente al retomar una ejecución interrumpida. | CAP-06 |
| RNF-09 | El sistema debe evitar que un aviso de pago repetido acredite puntos dos veces. | Fiabilidad | 0 acreditaciones duplicadas cuando el banco envía más de una vez el mismo número de transacción, incluso al mismo tiempo. | CAP-09 |
| RNF-10 | El sistema debe calcular los puntos exactamente según las reglas del negocio. | Adecuación funcional | El 100 % de los casos de prueba de acumulación (1 punto por dólar), canje (100 puntos por 1 dólar), reversión y convenio coincide con el valor esperado. | CAP-03, CAP-04, CAP-05, CAP-09 |
| RNF-11 | El sistema debe mostrar la misma información de producto a cajeros, clientes y bancos. | Adecuación funcional | 0 diferencias de precio y stock entre las tres consultas de un mismo producto, hechas sin movimientos entre una y otra. | CAP-01, CAP-07 |
| RNF-12 | El sistema debe generar números de transacción sin repetición. | Adecuación funcional | 0 números de transacción repetidos entre todas las ventas confirmadas, incluidas las simultáneas. | CAP-03 |
| RNF-13 | El sistema debe responder a los bancos aliados en el formato acordado. | Compatibilidad | El 100 % de las solicitudes de los bancos recibe una respuesta en el formato documentado, también cuando hay error. | CAP-07, CAP-09 |
| RNF-14 | El sistema debe enviar los avisos de compra en el formato acordado con cada banco. | Compatibilidad | El 100 % de los avisos enviados incluye datos del cliente, monto, productos y número de transacción en el formato acordado con el banco. | CAP-08 |
| RNF-15 | El sistema debe documentar por completo la integración para los bancos aliados. | Compatibilidad | El 100 % de las operaciones disponibles para bancos está documentado en cada versión publicada. | CAP-07, CAP-09 |
| RNF-16 | El sistema debe poder usarse desde cualquier dispositivo previsto. | Usabilidad | El 100 % de las funciones de cada rol se completa en 3 tipos de dispositivo: celular, tableta y escritorio. | CAP-01, CAP-10 |
| RNF-17 | El sistema debe mostrar a cada usuario un menú sin opciones ajenas a su rol. | Usabilidad | 0 opciones no permitidas visibles en el menú de cada uno de los 4 roles. | CAP-10 |
| RNF-18 | El sistema debe cifrar las comunicaciones. | Seguridad | El 100 % de las comunicaciones con usuarios, bancos aliados y demás sistemas externos viaja cifrado. | CAP-07, CAP-08, CAP-09, CAP-10 |
| RNF-19 | El sistema debe proteger los datos personales de los clientes en los registros técnicos. | Seguridad | 0 datos personales de clientes visibles en los registros técnicos tras ejecutar todos los flujos de prueba. | CAP-03, CAP-08, CAP-09, CAP-10 |
| RNF-20 | El sistema debe almacenar las contraseñas de forma que no se puedan recuperar. | Seguridad | El 100 % de las contraseñas almacenadas está protegido de forma irreversible; 0 en texto legible. | CAP-10 |
| RNF-21 | El sistema debe impedir el acceso a funciones y datos ajenos. | Seguridad | 0 accesos concedidos al intentar, con cada rol, funciones de otro rol o datos de otro cliente, aunque se evite el menú. | CAP-04, CAP-10 |
| RNF-22 | El sistema debe proteger las cuentas contra intentos repetidos de acceso. | Seguridad | El 100 % de las cuentas queda bloqueado tras 5 intentos fallidos seguidos. | CAP-10 |
| RNF-23 | El sistema debe limitar la vigencia de las sesiones. | Seguridad | 0 operaciones aceptadas con una sesión de más de 15 minutos sin renovar, y 0 renovaciones aceptadas después de 7 días o tras cerrar sesión. | CAP-10 |
| RNF-24 | El sistema debe proteger las operaciones críticas contra abuso. | Seguridad | 0 ventas, devoluciones, canjes, ajustes o acreditaciones ejecutados a partir de solicitudes sin identidad válida, sin permiso o repetidas. | CAP-02, CAP-03, CAP-04, CAP-05, CAP-09 |
| RNF-25 | El sistema debe separar el acceso de los bancos del acceso de las personas. | Seguridad | 0 accesos concedidos al usar credenciales de banco en funciones de personas, o credenciales de persona en operaciones de bancos. | CAP-07, CAP-09, CAP-10 |
| RNF-26 | El sistema debe dejar rastro de toda operación de negocio relevante. | Seguridad | El 100 % de los movimientos de inventario, ventas, devoluciones e interacciones con bancos queda en auditoría. | CAP-02, CAP-03, CAP-04, CAP-07, CAP-08, CAP-09 |
| RNF-27 | El sistema debe permitir cambiar las reglas configurables sin modificar el software. | Mantenibilidad | 0 cambios de código y 0 despliegues para modificar umbrales de stock, umbrales de banco, tablas de convenio o el momento de la campaña. | CAP-02, CAP-06, CAP-08, CAP-09 |
| RNF-28 | El sistema debe cambiar la dirección del banco aliado según el ambiente. | Portabilidad | 0 cambios de código al pasar del simulador de desarrollo al banco real. | CAP-08 |
| RNF-29 | El sistema debe funcionar en desarrollo con un simulador del sistema de auditoría. | Portabilidad | El 100 % de las operaciones auditables funciona con el simulador, con 0 cambios de código al pasar al sistema corporativo. | CAP-02, CAP-03, CAP-04, CAP-07, CAP-08, CAP-09 |

## Expectativas operativas cubiertas

| Necesidad del negocio | Cifra esperada en la iniciativa | RNF |
|---|---|---|
| Volumen con que se mide el rendimiento | Al menos 1.000.000 de registros entre productos, ventas y clientes | RNF-01 |
| Usuarios consultando catálogo e inventario al mismo tiempo | 500 sin degradación | RNF-02 |
| Rapidez de las consultas | 95 % de las lecturas en menos de 300 ms, con el volumen completo | RNF-01 |
| Respuesta a los bancos aliados | Menos de 500 ms con 100 solicitudes por segundo | RNF-03 |
| Espera máxima por un banco durante una venta | 2 segundos; la venta nunca se bloquea | RNF-04 |
| Ventas simultáneas | Dos cajeros nunca venden la misma última unidad; saldos de puntos siempre consistentes | RNF-05, RNF-07 |
| Dispositivos | Celular, tableta y escritorio | RNF-16 |
| Protección de la información | Datos de clientes protegidos; comunicación cifrada; operaciones críticas protegidas contra abuso | RNF-19, RNF-20, RNF-21, RNF-18, RNF-22, RNF-24 |
| Trazabilidad | Toda operación de negocio relevante queda en auditoría | RNF-26 |

## Cifras por pedir al negocio

La iniciativa no da estos valores. No se inventaron, así que todavía no hay un RNF para los que no citan uno.

| Pregunta | Categoría | CAP afectada |
|---|---|---|
| ¿Qué disponibilidad mensual necesita la plataforma y en qué horario? | Fiabilidad | CAP-03, CAP-07 |
| ¿Los 500 ms para los bancos aplican a todas las respuestas o a un porcentaje? RNF-03 asume todas. | Eficiencia de desempeño | CAP-07, CAP-09 |
| ¿Cuántas solicitudes por minuto se consideran abuso en una operación crítica? RNF-24 no fija ese límite. | Seguridad | CAP-03, CAP-09 |
| ¿En cuánto tiempo debe un cajero nuevo completar una venta sin ayuda? | Usabilidad | CAP-03 |
| ¿Cuánto tiempo se conservan los registros de auditoría? | Seguridad | CAP-02, CAP-03, CAP-04, CAP-07, CAP-08, CAP-09 |
| ¿Los canjes de puntos y los inicios de sesión cuentan como operaciones relevantes para auditoría? RNF-26 no los incluye. | Seguridad | CAP-05, CAP-10 |
