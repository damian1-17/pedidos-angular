# frontend-pedidos - Frontend Angular

Aplicación frontend desarrollada con Angular 17 y Bootstrap que consume la API REST del backend Jakarta EE para gestionar pedidos mediante un CRUD completo.

---

## Tecnologías

- Angular 17 (Standalone Components)
- Bootstrap 5
- TypeScript
- HttpClient

---

## Estructura del Proyecto

```
src/
├── main.ts
├── index.html
├── styles.css
└── app/
    ├── app.ts                        # Componente raíz
    ├── app.html
    ├── app.config.ts                 # Configuración (provideHttpClient)
    ├── pedido/
    │   ├── pedido.ts                 # Interface Pedido
    │   ├── pedido.component.ts       # Componente CRUD
    │   ├── pedido.html               # Template con tabla y modal
    │   └── pedido.css
    └── services/
        └── pedido.service.ts         # Servicio HTTP
```

---

## Requisitos Previos

- Node.js 18+
- Angular CLI 17+
- Backend Jakarta EE corriendo en `http://localhost:8080`

---

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Instalar Bootstrap
npm install bootstrap

# 3. Verificar angular.json - styles debe incluir:
# "node_modules/bootstrap/dist/css/bootstrap.min.css"
```

---

## Ejecutar

```bash
ng serve
```

La aplicación estará disponible en: **http://localhost:4200**

---

## Configuración de la API

La URL base del backend se configura en `src/app/services/pedido.service.ts`:

```typescript
private apiUrl = 'http://localhost:8080/demojk/api/pedidos';
```

> **Nota:** El backend debe tener CORS habilitado. El `CorsFilter.java` en el proyecto Jakarta EE lo configura automáticamente.

---

## Funcionalidades

| Operación | Descripción |
|---|---|
| Listar | Muestra todos los pedidos en una tabla |
| Crear | Abre un modal para registrar un nuevo pedido |
| Editar | Abre un modal con los datos del pedido seleccionado |
| Eliminar | Solicita confirmación y elimina el pedido |

---

## Modelo de Datos

```typescript
export interface Pedido {
  id?: number;
  cliente: string;
  descripcion: string;
  cantidad: number;
  total: number;
  fecha: string;
}
```

---

## Dependencia del Backend

Asegúrate de que el backend Jakarta EE esté corriendo antes de usar la aplicación:

```bash
# En el proyecto demojk
mvn clean package -DskipTests
docker-compose up --build
```