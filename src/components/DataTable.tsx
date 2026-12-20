import { useState } from "react";

// Definición de las columnas
export interface Columna<T> {
    clave: keyof T;
    titulo: string;
    actualizar?: (valor: string) => Partial<T>;
}

// Propiedades del componente
interface DataTableProps<T> {
    datos: T[];
    columnas: Columna<T>[];
}

export function DataTable<T extends { id: number }>({
    datos,
    columnas
}: DataTableProps<T>) {

    // Estado de los registros
    const [filas, setFilas] = useState<T[]>(datos);

    // Identificador de la fila en edición
    const [editando, setEditando] = useState<number | null>(null);

    // Estado temporal de edición
    const [cambios, setCambios] = useState<Partial<T>>({});

    // Iniciar edición
    function editar(fila: T) {
        setEditando(fila.id);
        setCambios({});
    }

    // Guardar modificaciones
    function guardar() {
        setFilas(filas.map(fila =>
            fila.id === editando
                ? { ...fila, ...cambios }
                : fila
        ));

        setEditando(null);
        setCambios({});
    }

    // Cancelar modificaciones
    function cancelar() {
        setEditando(null);
        setCambios({});
    }

    return (
        <table>
            <thead>
                <tr>
                    {columnas.map(columna => (
                        <th key={String(columna.clave)}>
                            {columna.titulo}
                        </th>
                    ))}

                    <th>Acciones</th>
                </tr>
            </thead>

            <tbody>
                {filas.map(fila => (
                    <tr key={fila.id}>

                        {columnas.map(columna => {
                            const actualizar = columna.actualizar;

                            return (
                                <td key={String(columna.clave)}>

                                    {editando === fila.id && actualizar ? (
                                        <input
                                            type="text"
                                            aria-label={columna.titulo}
                                            value={String(
                                                cambios[columna.clave]
                                                ?? fila[columna.clave]
                                            )}
                                            onChange={e => {
                                                const valor = e.target.value;

                                                setCambios(anterior => ({
                                                    ...anterior,
                                                    ...actualizar(valor)
                                                }));
                                            }}
                                        />
                                    ) : (
                                        String(fila[columna.clave])
                                    )}

                                </td>
                            );
                        })}

 <td>
    <div className="acciones">

        {editando === fila.id ? (
            <>
                <button
                    className="btn-guardar"
                    onClick={guardar}
                >
                    Guardar
                </button>

                <button
                    className="btn-cancelar"
                    onClick={cancelar}
                >
                    Cancelar
                </button>
            </>
        ) : (
            <button
                className="btn-editar"
                onClick={() => editar(fila)}
                disabled={editando !== null}
            >
                Editar
            </button>
        )}

    </div>
</td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}