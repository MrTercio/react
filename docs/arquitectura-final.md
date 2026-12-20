# Arquitectura final del proyecto

## 1. Introducción

El proyecto consiste en el desarrollo de una aplicación
de gestión universitaria utilizando React y TypeScript.

El objetivo principal es aplicar técnicas de tipado estricto
para mejorar la seguridad, reutilización y mantenimiento
del código.

## 2. Genéricos

Se implementó un componente genérico DataTable<T> que
permite representar diferentes tipos de entidades mediante
una misma estructura de tabla.

El uso de genéricos evita duplicar componentes y permite
mantener la seguridad de los tipos.

También se utilizó keyof T para garantizar que las columnas
correspondan a propiedades existentes de cada entidad.

En JavaScript, acceder a una propiedad inexistente podría
devolver undefined sin generar una advertencia previa.

## 3. Uniones discriminadas

En el módulo anterior se implementó el tipo EstadoMatricula,
compuesto por tres estados posibles:

- ACTIVA
- SUSPENDIDA
- FINALIZADA

Cada estado contiene propiedades específicas que pueden
utilizarse después de comprobar su discriminante.

Esto permite detectar accesos incorrectos a propiedades
durante el desarrollo.

## 4. Análisis exhaustivo con never

Se utilizó el tipo never dentro del bloque default de la
función generarReporte.

Su finalidad es garantizar que todos los estados posibles
sean contemplados dentro del switch.

Si en el futuro se incorpora un nuevo estado y no se añade
su correspondiente case, TypeScript detectará un error
durante la compilación.

## 5. Tipos de utilidad: Partial<T>

Se utilizó Partial<T> para gestionar el estado temporal
de edición de los estudiantes.

Este tipo convierte todas las propiedades en opcionales,
permitiendo almacenar únicamente los campos modificados.

Al guardar los cambios, se combinan los nuevos valores
con los datos originales del estudiante.

Esto facilita las actualizaciones parciales sin perder
la información existente.

## 6. Manejo de librerías externas

Se incorporó la librería date-fns para realizar operaciones
con fechas.

Se desarrolló la función calcularDiferenciaDias, que recibe
dos parámetros de tipo Date y devuelve un resultado de
tipo number.

La utilización de tipos estrictos permite detectar llamadas
con argumentos incompatibles durante el desarrollo.

## 7. Comparación entre TypeScript y JavaScript

| Característica | JavaScript | TypeScript |
|---|---|---|
| Tipado | Dinámico | Estático durante el desarrollo |
| Interfaces | No | Sí |
| Genéricos nativos | No | Sí |
| Tipos de utilidad | No | Sí |
| Análisis exhaustivo de tipos | No | Sí |

TypeScript permite detectar numerosos errores antes de
ejecutar la aplicación, aunque sigue siendo necesario
validar los datos externos durante la ejecución.

## 8. Verificación del proyecto

Se realizaron comprobaciones de tipado utilizando
el compilador de TypeScript con la opción --noEmit.

El resultado obtenido fue de cero errores de tipado.

## 9. Conclusión

La utilización de TypeScript junto con React permitió
desarrollar una aplicación modular, reutilizable y
fácil de mantener.

Los genéricos, las uniones discriminadas, el tipo never
y los tipos de utilidad contribuyeron a reducir posibles
errores de programación y facilitar futuras ampliaciones
del sistema.