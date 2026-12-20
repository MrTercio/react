import { DataTable } from "./components/DataTable";
import type { Columna } from "./components/DataTable";
import type { Estudiante } from "./types/estudiante";
import { calcularDiferenciaDias } from "./utils/fechas";

function App() {
const fechaInicio = new Date(2026, 2, 1);
const fechaFin = new Date(2026, 6, 1);

const duracion = calcularDiferenciaDias(
    fechaInicio,
    fechaFin
);
    const estudiantes: Estudiante[] = [
        {
            id: 1,
            nombre: "Matías",
            apellido: "Meneghin",
            correo: "matias@example.com",
            carrera: "Ingeniería en Sistemas"
        },
        {
            id: 2,
            nombre: "Ana",
            apellido: "García",
            correo: "ana@example.com",
            carrera: "Arquitectura"
        },
        {
            id: 3,
            nombre: "Lucas",
            apellido: "Pérez",
            correo: "lucas@example.com",
            carrera: "Administración"
        }
    ];

    const columnas: Columna<Estudiante>[] = [
    {
        clave: "id",
        titulo: "ID"
    },
    {
        clave: "nombre",
        titulo: "Nombre",
        actualizar: valor => ({ nombre: valor })
    },
    {
        clave: "apellido",
        titulo: "Apellido",
        actualizar: valor => ({ apellido: valor })
    },
    {
        clave: "correo",
        titulo: "Correo",
        actualizar: valor => ({ correo: valor })
    },
    {
        clave: "carrera",
        titulo: "Carrera",
        actualizar: valor => ({ carrera: valor })
    }
];

return (
    <main>
        <h1>Sistema de Gestión Universitaria</h1>
        <h2>Listado de estudiantes</h2><div className="periodo-academico">
    <h3>Período académico</h3>

    <p>Inicio: {fechaInicio.toLocaleDateString("es-AR")}</p>

    <p>Finalización: {fechaFin.toLocaleDateString("es-AR")}</p>

    <p>Duración: {duracion} días</p>
</div>
        <div className="contenedor-tabla">
            <DataTable
                datos={estudiantes}
                columnas={columnas}
            />
        </div>
    </main>
);
}

export default App;