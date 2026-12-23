# Requerimientos funcionales · ShopCore (Retail)

Cada requerimiento describe una sola acción observable del sistema y cita la capacidad (CAP) de la iniciativa de la que sale. Son 83 requerimientos y cubren las diez capacidades. Lo que la iniciativa no aclara está al final, en "Puntos por confirmar con el negocio".

## CAP-01 · Catálogo de productos

| ID | Requerimiento | CAP |
|---|---|---|
| RF-01 | El sistema debe mostrar al cajero el catálogo de productos con la vista del punto de pago. | CAP-01 |
| RF-02 | El sistema debe mostrar al cliente el mismo catálogo con la vista del canal en línea. | CAP-01 |
| RF-03 | El sistema debe permitir al cajero y al cliente filtrar el catálogo por categoría. | CAP-01 |
| RF-04 | El sistema debe permitir al cajero y al cliente filtrar el catálogo por rango de precio. | CAP-01 |
| RF-05 | El sistema debe permitir al cajero y al cliente filtrar el catálogo por estado: disponible, agotado o descontinuado. | CAP-01 |
| RF-06 | El sistema debe mostrar de cada producto su nombre, SKU, precio, stock disponible, categoría e imagen. | CAP-01 |
| RF-07 | El sistema debe entregar el catálogo en páginas de hasta 50 productos. | CAP-01 |

## CAP-02 · Gestión de inventario

| ID | Requerimiento | CAP |
|---|---|---|
| RF-08 | El sistema debe permitir al supervisor registrar entradas de inventario por compras a proveedor. | CAP-02 |
| RF-09 | El sistema debe permitir al supervisor registrar salidas de inventario por pérdidas o devoluciones. | CAP-02 |
| RF-10 | El sistema debe permitir al supervisor registrar ajustes manuales de inventario. | CAP-02 |
| RF-11 | El sistema debe rechazar todo movimiento de inventario que no tenga motivo. | CAP-02 |
| RF-12 | El sistema debe actualizar el stock del producto al registrar una entrada, una salida o un ajuste. | CAP-02 |
| RF-13 | El sistema debe guardar cada movimiento en el historial del producto con fecha, usuario y motivo. | CAP-02 |
| RF-14 | El sistema debe registrar en auditoría cada movimiento de inventario. | CAP-02 |
| RF-15 | El sistema debe permitir al administrador configurar el umbral mínimo de stock de cada producto. | CAP-02 |
| RF-16 | El sistema debe enviar una alerta por correo al supervisor y al administrador cuando el stock de un producto cae por debajo de su umbral mínimo. | CAP-02 |

## CAP-03 · Venta en punto de pago

| ID | Requerimiento | CAP |
|---|---|---|
| RF-17 | El sistema debe permitir al cajero agregar productos a la venta por SKU. | CAP-03 |
| RF-18 | El sistema debe permitir al cajero agregar productos a la venta mediante una búsqueda. | CAP-03 |
| RF-19 | El sistema debe mostrar al cajero el precio y el stock actuales de cada producto que agrega a la venta. | CAP-03 |
| RF-20 | El sistema debe permitir al cajero elegir el método de pago de la venta. | CAP-03 |
| RF-21 | El sistema debe avisar al cajero, antes de confirmar, cuando un producto de la venta se quedó sin stock porque otro cajero vendió la última unidad. | CAP-03 |
| RF-22 | El sistema debe rechazar la confirmación de una venta que incluya más unidades de un producto que su stock disponible. | CAP-03 |
| RF-23 | El sistema debe descontar del inventario las unidades vendidas de cada producto al confirmar la venta. | CAP-03 |
| RF-24 | El sistema debe asignar a cada venta confirmada un número de transacción único. | CAP-03 |
| RF-25 | El sistema debe acreditar al cliente 1 punto por cada dólar de la venta confirmada. | CAP-03 |
| RF-26 | El sistema debe enviar al cliente el recibo digital por correo al confirmar la venta. | CAP-03 |
| RF-27 | El sistema debe registrar en auditoría cada venta confirmada. | CAP-03 |

## CAP-04 · Devoluciones

| ID | Requerimiento | CAP |
|---|---|---|
| RF-28 | El sistema debe permitir al supervisor procesar la devolución total de una venta. | CAP-04 |
| RF-29 | El sistema debe permitir al supervisor procesar la devolución de algunos productos de una venta. | CAP-04 |
| RF-30 | El sistema debe impedir que un usuario con un rol distinto de supervisor procese devoluciones. | CAP-04 |
| RF-31 | El sistema debe reincorporar al inventario las unidades devueltas al procesar la devolución. | CAP-04 |
| RF-32 | El sistema debe revertir los puntos ganados en la venta en proporción al monto devuelto. | CAP-04 |
| RF-33 | El sistema debe marcar la venta como devuelta parcialmente o devuelta totalmente, según lo devuelto. | CAP-04 |
| RF-34 | El sistema debe rechazar una nueva devolución sobre una venta ya devuelta en su totalidad. | CAP-04 |
| RF-35 | El sistema debe enviar al cliente la confirmación de la devolución por correo. | CAP-04 |
| RF-36 | El sistema debe registrar en auditoría cada devolución procesada. | CAP-04 |

## CAP-05 · Puntos de fidelización

| ID | Requerimiento | CAP |
|---|---|---|
| RF-37 | El sistema debe permitir al cliente consultar su saldo de puntos. | CAP-05 |
| RF-38 | El sistema debe permitir al cliente consultar el historial de sus acumulaciones y canjes de puntos. | CAP-05 |
| RF-39 | El sistema debe permitir al cajero aplicar un canje de puntos del cliente a la venta en curso. | CAP-05 |
| RF-40 | El sistema debe convertir los puntos canjeados en descuento a razón de 100 puntos por 1 dólar. | CAP-05 |
| RF-41 | El sistema debe rechazar un canje de menos de 100 puntos. | CAP-05 |
| RF-42 | El sistema debe rechazar un canje de más puntos que los disponibles en el saldo del cliente. | CAP-05 |
| RF-43 | El sistema debe descontar del saldo del cliente los puntos canjeados. | CAP-05 |
| RF-44 | El sistema debe restar el descuento del canje al total de la venta en curso. | CAP-05 |

## CAP-06 · Campañas automáticas de promociones

| ID | Requerimiento | CAP |
|---|---|---|
| RF-45 | El sistema debe ejecutar automáticamente el proceso de campañas una vez por semana en el momento configurado. | CAP-06 |
| RF-46 | El sistema debe permitir al administrador configurar el momento de la ejecución semanal, con el lunes a las 6:00 a. m. como valor por defecto. | CAP-06 |
| RF-47 | El sistema debe identificar a los clientes sin compras en los últimos 30, 60 y 90 días. | CAP-06 |
| RF-48 | El sistema debe identificar los productos cuyo stock supera el 150 % de su promedio de ventas de los últimos 30 días. | CAP-06 |
| RF-49 | El sistema debe seleccionar para cada cliente inactivo los productos con exceso de stock de las categorías que solía comprar. | CAP-06 |
| RF-50 | El sistema debe enviar a cada cliente inactivo un correo personalizado con los descuentos en los productos seleccionados para él. | CAP-06 |
| RF-51 | El sistema debe enviar al administrador un resumen de cada ejecución con clientes contactados, productos incluidos, errores y duración. | CAP-06 |
| RF-52 | El sistema debe permitir al administrador lanzar manualmente el proceso de campañas. | CAP-06 |
| RF-53 | El sistema debe retomar un proceso de campañas interrumpido con los clientes que faltaban por contactar. | CAP-06 |

## CAP-07 · Catálogo para bancos aliados

| ID | Requerimiento | CAP |
|---|---|---|
| RF-54 | El sistema debe permitir a los bancos con convenio consultar por páginas el catálogo con precio y stock. | CAP-07 |
| RF-55 | El sistema debe permitir a los bancos con convenio consultar el detalle de un producto por su SKU. | CAP-07 |
| RF-56 | El sistema debe identificar a cada banco aliado mediante credenciales propias. | CAP-07 |
| RF-57 | El sistema debe rechazar las consultas que no presenten credenciales válidas de un banco con convenio. | CAP-07 |
| RF-58 | El sistema debe registrar en auditoría cada consulta de un banco con banco, operación, fecha y resultado. | CAP-07 |
| RF-59 | El sistema debe poner a disposición de los bancos aliados la documentación para integrarse por su cuenta. | CAP-07 |

## CAP-08 · Aviso al banco por compra de alto valor

| ID | Requerimiento | CAP |
|---|---|---|
| RF-60 | El sistema debe permitir al administrador configurar el umbral de compra de alto valor de cada banco aliado. | CAP-08 |
| RF-61 | El sistema debe enviar al banco aliado los datos del cliente, el monto, los productos y el número de transacción al confirmar una venta que supera el umbral de ese banco. | CAP-08 |
| RF-62 | El sistema debe mostrar al cajero en pantalla la oferta de crédito que responda el banco. | CAP-08 |
| RF-63 | El sistema debe registrar en auditoría el resultado de cada aviso al banco: oferta recibida, sin respuesta o error. | CAP-08 |

## CAP-09 · Puntos extra por pago con tarjeta del banco

| ID | Requerimiento | CAP |
|---|---|---|
| RF-64 | El sistema debe recibir del banco aliado el aviso de pago con su tarjeta, con el documento del cliente, el monto pagado y el número de transacción del banco. | CAP-09 |
| RF-65 | El sistema debe rechazar los avisos de pago que no provengan de un banco aliado. | CAP-09 |
| RF-66 | El sistema debe rechazar los avisos de pago cuyo número de transacción del banco ya fue procesado. | CAP-09 |
| RF-67 | El sistema debe permitir al administrador configurar la tabla de puntos del convenio de cada banco. | CAP-09 |
| RF-68 | El sistema debe calcular los puntos adicionales con la tabla del convenio del banco que envía el aviso. | CAP-09 |
| RF-69 | El sistema debe acreditar los puntos adicionales en el saldo del cliente. | CAP-09 |
| RF-70 | El sistema debe avisar al cliente, al móvil o por correo, los puntos adicionales acreditados. | CAP-09 |
| RF-71 | El sistema debe registrar en auditoría el resultado de cada aviso de pago recibido. | CAP-09 |

## CAP-10 · Acceso seguro por rol

| ID | Requerimiento | CAP |
|---|---|---|
| RF-72 | El sistema debe permitir a cada persona iniciar sesión con su correo y contraseña. | CAP-10 |
| RF-73 | El sistema debe permitir a cada usuario solo las funciones de su rol: administrador, supervisor, cajero o cliente. | CAP-10 |
| RF-74 | El sistema debe adaptar el menú al rol del usuario que inició sesión. | CAP-10 |
| RF-75 | El sistema debe permitir al cliente consultar su perfil. | CAP-10 |
| RF-76 | El sistema debe permitir al cliente consultar su historial de compras. | CAP-10 |
| RF-77 | El sistema debe impedir que un cliente consulte el perfil, las compras o los puntos de otro cliente. | CAP-10 |
| RF-78 | El sistema debe dar por vencida la sesión activa a los 15 minutos si no se renueva. | CAP-10 |
| RF-79 | El sistema debe permitir renovar la sesión durante los 7 días siguientes al inicio de sesión. | CAP-10 |
| RF-80 | El sistema debe bloquear la cuenta tras 5 intentos fallidos seguidos de inicio de sesión. | CAP-10 |
| RF-81 | El sistema debe permitir al usuario cerrar su sesión. | CAP-10 |
| RF-82 | El sistema debe rechazar la renovación de una sesión cerrada. | CAP-10 |
| RF-83 | El sistema debe impedir que un banco aliado inicie sesión como persona. | CAP-10 |

## Puntos por confirmar con el negocio

Estos RF se escribieron con los supuestos de la segunda columna. Si el negocio responde otra cosa, hay que revisar los RF de la CAP afectada.

| Pregunta | Cómo quedó por ahora | CAP afectada |
|---|---|---|
| El objetivo menciona la venta en línea, pero ninguna CAP describe cómo compra el cliente en ese canal (carrito, pago, entrega). | No hay RF de compra en línea. El cliente solo consulta el catálogo en ese canal. | CAP-01, CAP-03 |
| ¿Quién crea, edita y descontinúa los productos? | No hay RF para ello, porque la iniciativa no lo asigna a ningún actor. | CAP-01 |
| Las devoluciones aparecen como salida de inventario en CAP-02, pero en CAP-04 el stock devuelto entra. | Las de RF-09 son devoluciones al proveedor. Las de RF-31 son del cliente. | CAP-02, CAP-04 |
| ¿La venta gana puntos sobre el total antes o después del descuento por canje? ¿Qué pasa con los centavos? | Los puntos se calculan sobre lo pagado y solo cuentan los dólares completos. | CAP-03, CAP-05 |
| ¿Se puede vender a alguien que no está registrado como cliente? | Sí, sin puntos ni recibo por correo. | CAP-03 |
| Si el cliente ya gastó los puntos que hay que revertir, ¿el saldo queda negativo? ¿Se devuelven los puntos canjeados y se revierten los puntos extra del banco? | RF-32 solo revierte los puntos ganados en la venta. El resto queda sin definir. | CAP-04, CAP-05, CAP-09 |
| ¿Los puntos vencen? | No vencen mientras el negocio no diga lo contrario. | CAP-05 |
| ¿Qué porcentaje de descuento lleva la campaña y quién lo define? ¿Cambia según los 30, 60 o 90 días de inactividad? | El descuento queda sin definir. | CAP-06 |
| El promedio de ventas de los últimos 30 días, ¿es diario, semanal o mensual? | Queda sin definir. Cambia por completo qué productos cuentan como exceso de stock. | CAP-06 |
| El aviso al banco sale al confirmar la venta. ¿Cómo usa el cliente un crédito para una compra que ya pagó? | RF-62 solo muestra la oferta. No modifica la venta. | CAP-08 |
| Si una venta supera el umbral de varios bancos, ¿se avisa a todos? | Se avisa a cada banco cuyo umbral se supere. | CAP-08 |
| ¿El cliente debe autorizar que sus datos se envíen al banco? ¿Qué datos se envían? | Queda sin definir. No se debe implementar el envío sin esta respuesta. | CAP-08 |
| ¿Cómo se desbloquea una cuenta bloqueada? | No hay RF de desbloqueo, porque la iniciativa no lo describe. | CAP-10 |
