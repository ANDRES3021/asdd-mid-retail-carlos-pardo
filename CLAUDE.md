# Contexto del agente — retail

> Contexto permanente del proyecto ShopCore. Se carga al inicio de cada sesión.
> Los detalles viven en `docs/`; aquí solo el mapa y las reglas.

## 1. Dominio

**Descripción general:** ShopCore es una cadena de retail mediana con tiendas físicas y canal de venta en línea. Hoy el inventario vive en hojas de cálculo, las promociones se envían por correo manual y el programa de puntos no tiene visibilidad en tiempo real. Eso provoca quiebres de stock que nadie anticipa, ventas de productos que ya no existen, clientes que no saben cuántos puntos tienen y campañas genéricas que no reactivan a nadie.

**Objetivo principal:** centralizar en una sola plataforma el catálogo, el inventario, la venta en caja y en línea, las devoluciones, los puntos y las campañas, y abrir un canal bidireccional con los bancos aliados, que ofrecen crédito y cashback en puntos.

**Principales procesos del dominio** (cada uno corresponde a una capacidad del negocio, CAP-xx):
- CAP-01 Catálogo de productos: consulta filtrable por categoría, precio y estado, en páginas de hasta 50 productos
- CAP-02 Gestión de inventario: entradas, salidas y ajustes con motivo; alerta por stock bajo el umbral mínimo
- CAP-03 Venta en punto de pago: descuenta stock y acredita 1 punto por cada dólar
- CAP-04 Devoluciones totales o parciales, con reversión proporcional de puntos
- CAP-05 Puntos de fidelización: saldo, historial y canje (100 puntos = 1 dólar; mínimo 100)
- CAP-06 Campañas automáticas semanales (por defecto, lunes a las 6:00 a. m.) para clientes inactivos a 30, 60 y 90 días
- CAP-07 Catálogo para bancos aliados
- CAP-08 Aviso al banco por compra de alto valor (umbral por banco, por ejemplo 500 dólares)
- CAP-09 Puntos extra por pago con tarjeta del banco
- CAP-10 Acceso seguro por rol

## 2. Actores y roles

| Actor | Tipo | Responsabilidades |
|---|---|---|
| Cajero | Humano interno | Atiende el punto de pago: busca productos, registra ventas, aplica canjes de puntos y comunica al cliente las ofertas de crédito |
| Supervisor | Humano interno | Responde por el inventario de la tienda: registra movimientos con motivo y recibe alertas de stock. Es el único que procesa devoluciones |
| Administrador | Humano interno | Opera la cadena: configura umbrales, convenios y campañas, lanza campañas a mano y recibe alertas de stock y reportes |
| Cliente | Humano externo | Compra y acumula puntos; consulta el catálogo en línea, su perfil, su historial de compras y su saldo de puntos (solo lo suyo) |
| Banco aliado | Sistema externo | Consulta catálogo y stock, recibe avisos de compras grandes, responde con ofertas de crédito e informa pagos con su tarjeta. Usa credenciales propias y nunca entra como persona (ej. NovaBanco) |
| Correo electrónico | Sistema externo | Canal principal: recibos, alertas de stock, devoluciones, campañas y reportes |
| Mensajería móvil (push/SMS) | Sistema externo | Aviso rápido al cliente por puntos extra acreditados |
| Sistema de auditoría | Sistema externo (simulado) | Registro externo de movimientos de inventario, ventas, devoluciones e interacciones con bancos |

## 3. Restricciones globales

Reglas obligatorias para el agente:

1. **La documentación es la fuente de verdad.** Antes de implementar, lee los documentos relevantes de `docs/`.
2. **No inventar.** Si un requisito, regla de negocio, cifra o dato no está documentado, pregunta. No lo supongas.
3. **Distinguir supuestos validados de no validados.** Solo usa como hecho lo que figure como validado en `docs/requisitos/supuestos.md`. Por ahora ninguno está validado.
4. **No renumerar requisitos.** Los IDs (CAP, RF, RNF, RES, ENT, HU) son permanentes. Los nuevos se añaden al final.
5. **Trazabilidad.** Todo cambio de código debe rastrearse a un requisito. Referencia el ID en el commit o en el test.
6. **No salir del alcance.** No agregues funcionalidades ni dependencias que no estén especificadas.
7. **No modificar documentación base sin que se pida.** Si detectas una contradicción, repórtala en lugar de corregirla en silencio.
8. **Cambios pequeños y verificables.** Un cambio por vez, con sus pruebas.
9. **Documentación y mensajes de commit en español.** Identificadores de código en [pendiente: inglés o español; decidir y mantener].

Invariantes del dominio que nunca deben romperse (vienen del documento de dominio):
- Dos cajeros nunca venden la misma última unidad, aunque confirmen a la vez.
- Ningún movimiento de inventario se pierde, aunque dos supervisores ajusten el mismo producto al mismo tiempo. Todo movimiento lleva motivo.
- Cada venta confirmada tiene un número de transacción único.
- Nunca se canjean más puntos de los disponibles, y el saldo de puntos es siempre consistente.
- Una venta devuelta en su totalidad no admite otra devolución.
- La venta nunca se bloquea por un banco: si tarda más de 2 segundos, continúa sin esperarlo.
- Una misma transacción informada por un banco nunca acredita puntos dos veces.
- El proceso de campañas es reanudable: al retomarlo no repite envíos.
- Toda operación de negocio relevante queda en auditoría.
- Cada rol ve solo lo que le corresponde (el cliente, solo su perfil, sus compras y sus puntos).
- La sesión activa dura 15 minutos y se renueva durante 7 días como máximo; la cuenta se bloquea tras 5 intentos fallidos seguidos.

Condiciones externas ya definidas:
- Los dos flujos con bancos (CAP-08 y CAP-09) se acuerdan con quien construya el dominio Banking (NovaBanco).
- El sistema de auditoría no existe en desarrollo y debe simularse.
- La dirección del banco cambia según el ambiente, para poder usar un simulador en desarrollo.

Puntos abiertos que no se deben decidir por cuenta propia (lista completa en `docs/requisitos/supuestos.md`; las cifras por pedir al negocio, al final de `RNF.md`):
- Cómo compra el cliente en línea: el objetivo lo menciona, pero ninguna CAP lo describe.
- Cómo usa el cliente una oferta de crédito que llega con la venta ya confirmada (CAP-08).
- Qué datos del cliente se envían al banco y si debe autorizarlo (CAP-08). No implementar el envío sin esta respuesta.
- Si el promedio de ventas de 30 días es diario, semanal o mensual, y qué descuento lleva la campaña (CAP-06).
- Qué pasa al devolver una venta si el cliente ya gastó los puntos (CAP-04, CAP-05).

## 4. Documentación

| Archivo / carpeta | Qué es | Cuándo usarlo | Estado |
|---|---|---|---|
| `README.md` | Presentación del repositorio y dominio asignado | Para saber de qué trata el proyecto | Creado |
| `CLAUDE.md` | Contexto permanente del agente (este archivo) | Al inicio de cada sesión | Creado |
| `docs/requisitos/RF.md` | Requisitos funcionales (RF-01 a RF-83) derivados de las CAP | Antes de implementar una funcionalidad | Creado |
| `docs/requisitos/RNF.md` | Requisitos no funcionales medibles (RNF-01 a RNF-29) | Rendimiento, seguridad, concurrencia, auditoría | Creado |
| `docs/requisitos/glosario.md` | Términos del dominio | Para usar el vocabulario correcto | Creado |
| `docs/requisitos/supuestos.md` | Dudas y supuestos por CAP | Antes de apoyarte en una suposición | Creado |
| `docs/guia-delegacion.md` | Qué se delega, qué se verifica y qué no se delega | Antes de asignar trabajo al agente | Creado |
| `docs/bitacora/semana-01.md` | Bitácora de delegación y afirmaciones del agente contrastadas | Para registrar qué se delegó, cómo se verificó y qué se corrigió | Creado |

Cifras del negocio (no cambiarlas; detalle en `RNF.md`):
al menos 1.000.000 de registros entre productos, ventas y clientes; 500 usuarios simultáneos en catálogo e inventario sin degradación; 95 % de lecturas en menos de 300 ms; bancos en menos de 500 ms con 100 solicitudes por segundo; espera máxima de 2 segundos por un banco durante la venta; compatibilidad con celular, tableta y escritorio.

## 5. Estado del proyecto

- **Fase actual:** análisis y especificación (Formación Mid Level ASDD, Semana 1). Todavía no se escribe código.
- **Especificación base:** documento "Dominio de partida: Retail · ShopCore" (10 capacidades, 5 actores, 4 sistemas externos contando a los bancos aliados).
- **Hecho:** los ocho entregables de la semana 1: README, `CLAUDE.md`, RF, RNF, glosario, supuestos, guía de delegación y bitácora. Los supuestos y las preguntas abiertas esperan respuesta del negocio.
- **Implementado:** nada todavía.
- **Falta:**
  - Historias de usuario y modelo de dominio
  - Diseño e implementación
  - Simulación del sistema de auditoría, del banco aliado y de los servicios de correo y mensajería

**Tecnologías:**
- Java 25 (LTS). Compilar con `--release 25`
- [Pendiente: Maven o Gradle]
- [Pendiente: framework, persistencia y pruebas; no asumir ninguno]

**Límite de complejidad:** [pendiente de definir por el ejercicio; mientras tanto, preferir soluciones simples y legibles, sin dependencias ni capas que no se justifiquen con un requisito].

**Convenciones de Java 25:**
- `record` para objetos de valor inmutables (ej. `Dinero`, `Sku`, `Puntos`).
- `sealed interface` con `switch` y pattern matching para estados (producto, venta, resultado del aviso al banco).
- Inmutabilidad y colecciones inmutables (`List.of`, `Map.of`).
- Dinero y precios con `BigDecimal`, nunca `double` ni `float`.
- Reglas de negocio en el dominio, no en la capa de entrada.

**Comandos:** [pendiente según Maven o Gradle: compilar, probar, ejecutar].

## 6. Convenciones de commits

Formato [Conventional Commits](https://www.conventionalcommits.org/): `tipo(alcance): descripción corta`

| Tipo | Uso |
|---|---|
| `docs` | Cambios en documentación |
| `feat` | Nueva funcionalidad |
| `fix` | Corrección de un error |
| `test` | Añadir o modificar pruebas |
| `refactor` | Cambio de código sin alterar el comportamiento |
| `chore` | Tareas de mantenimiento (build, dependencias, configuración) |

Reglas:
- Descripción en español, en imperativo, en minúscula y sin punto final.
- Un commit por cambio lógico.
- Referenciar el requisito cuando aplique.
- Sin coautoría del agente: ningún commit lleva `Co-Authored-By` de Claude ni otra atribución a una IA. El autor es solo el aprendiz.

Ejemplos:
- `docs(requisitos): agrega RF de CAP-03 venta en punto de pago`
- `feat(puntos): rechaza canjes de menos de 100 puntos (RF-41)`
- `fix(ventas): evita vender dos veces la última unidad (RNF-05)`
- `test(devoluciones): cubre el rechazo de una segunda devolución total (RF-34)`
