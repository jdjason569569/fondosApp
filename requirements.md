# Caso de Negocio: Manejo de Fondos (FPV/FIC) para Clientes BTG

## Objetivo
Diseñar e implementar una aplicación web interactiva y responsiva que permita a un usuario final gestionar sus fondos de inversión.

---

## 📋 Requisitos Funcionales
1. **Visualización:** Ver la lista de fondos disponibles.
2. **Suscripción:** Unirse a un fondo si se cumple con el monto mínimo requerido.
3. **Cancelación:** Salir de un fondo y visualizar el saldo actualizado inmediatamente.
4. **Historial:** Ver el registro de transacciones (suscripciones y cancelaciones).
5. **Notificaciones:** Seleccionar el método de notificación (Email o SMS) al suscribirse.
6. **Validación de Saldo:** Mostrar mensajes de error si el saldo es insuficiente.

---

## 🛠️ Requisitos Técnicos
- **Framework:** Angular v16.
- **Estado:** Uso Servicios/Observables
- **Consumo de Datos:** API REST simulada (Mocks locales)
- **UI/UX:** Diseño responsivo, validación de formularios y feedback visual (loading states).
- **Calidad:** Código limpio, estructurado y debidamente comentado.

### Extras Valorados
- Pruebas unitarias en karma jasmine.
- Uso de TypeScript (en Angular).
- Navegación y ruteo avanzado.
- Componentes reutilizables.

---

## 💰 Consideraciones de Negocio
- **Saldo Inicial:** COP $500.000 (Usuario único).
- **Lógica:** No requiere backend real ni autenticación.

### Fondos Disponibles
| ID | Nombre | Monto Mínimo | Categoría |
|:---|:---|:---|:---|
| 1 | FPV_BTG_PACTUAL_RECAUDADORA | $75.000 | FPV |
| 2 | FPV_BTG_PACTUAL_ECOPETROL | $125.000 | FPV |
| 3 | DEUDAPRIVADA | $50.000 | FIC |
| 4 | FDO-ACCIONES | $250.000 | FIC |
| 5 | FPV_BTG_PACTUAL_DINAMICA | $100.000 | FPV |

---
