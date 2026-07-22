# API Registro de Iguanas - Postman

**Base URL:** `http://localhost:3000`

---

## 1. Listar todas las iguanas

`GET /iguanas`

### Respuesta

```json
[
  {
    "_id": "667a1b2c3d4e5f6a7b8c9d0e",
    "nombre": "Rex",
    "especie": "Iguana verde",
    "edad": 3,
    "peso": 2.5,
    "color": "Verde",
    "sexo": "Macho",
    "fechaNacimiento": "2023-05-10T00:00:00.000Z",
    "observaciones": "",
    "createdAt": "2026-06-15T15:00:00.000Z",
    "updatedAt": "2026-06-15T15:00:00.000Z"
  }
]
```

---

## 2. Obtener una iguana por ID

`GET /iguanas/:id`

### Respuesta exitosa

```json
{
  "_id": "667a1b2c3d4e5f6a7b8c9d0e",
  "nombre": "Rex",
  "especie": "Iguana verde",
  "edad": 3,
  "peso": 2.5,
  "color": "Verde",
  "sexo": "Macho",
  "fechaNacimiento": "2023-05-10T00:00:00.000Z",
  "observaciones": "Tranquila y dócil",
  "createdAt": "2026-06-15T15:00:00.000Z",
  "updatedAt": "2026-06-15T15:00:00.000Z"
}
```

### Error (404)

```json
{
  "error": "Iguana no encontrada"
}
```

---

## 3. Crear una nueva iguana

`POST /iguanas`

**Headers:** `Content-Type: application/json`

### Body mínimo requerido

```json
{
  "nombre": "Rex",
  "especie": "Iguana verde",
  "edad": 3,
  "peso": 2.5,
  "color": "Verde",
  "sexo": "Macho"
}
```

### Body completo

```json
{
  "nombre": "Luna",
  "especie": "Iguana del Caribe",
  "edad": 5,
  "peso": 3.2,
  "color": "Azul turquesa",
  "sexo": "Hembra",
  "fechaNacimiento": "2021-03-20",
  "observaciones": "Muy activa, le gusta tomar sol"
}
```

### Respuesta (201 Created)

```json
{
  "_id": "667a1b2c3d4e5f6a7b8c9d0f",
  "nombre": "Luna",
  "especie": "Iguana del Caribe",
  "edad": 5,
  "peso": 3.2,
  "color": "Azul turquesa",
  "sexo": "Hembra",
  "fechaNacimiento": "2021-03-20T00:00:00.000Z",
  "observaciones": "Muy activa, le gusta tomar sol",
  "createdAt": "2026-06-15T15:00:00.000Z",
  "updatedAt": "2026-06-15T15:00:00.000Z"
}
```

### Error (400) - Campo faltante

```json
{
  "error": "Iguana validation failed: nombre: Path `nombre` is required."
}
```

---

## 4. Actualizar una iguana

`PUT /iguanas/:id`

**Headers:** `Content-Type: application/json`

### Body (parcial)

```json
{
  "edad": 4,
  "peso": 3.0,
  "observaciones": "Creció y ahora pesa más"
}
```

### Respuesta (200 OK)

```json
{
  "_id": "667a1b2c3d4e5f6a7b8c9d0e",
  "nombre": "Rex",
  "especie": "Iguana verde",
  "edad": 4,
  "peso": 3.0,
  "color": "Verde",
  "sexo": "Macho",
  "fechaNacimiento": "2023-05-10T00:00:00.000Z",
  "observaciones": "Creció y ahora pesa más",
  "createdAt": "2026-06-15T15:00:00.000Z",
  "updatedAt": "2026-06-15T15:10:00.000Z"
}
```

### Error (404)

```json
{
  "error": "Iguana no encontrada"
}
```

---

## 5. Eliminar una iguana

`DELETE /iguanas/:id`

### Respuesta (200 OK)

```json
{
  "mensaje": "Iguana eliminada"
}
```

### Error (404)

```json
{
  "error": "Iguana no encontrada"
}
```

---

## Campos del modelo

| Campo            | Tipo   | Requerido | Valores / Formato      |
|------------------|--------|-----------|------------------------|
| `nombre`         | String | sí        |                        |
| `especie`        | String | sí        |                        |
| `edad`           | Number | sí        | mínimo 0               |
| `peso`           | Number | sí        | mínimo 0               |
| `color`          | String | sí        |                        |
| `sexo`           | String | sí        | `"Macho"` o `"Hembra"` |
| `fechaNacimiento`| Date   | no        | `YYYY-MM-DD`           |
| `observaciones`  | String | no        |                        |
