//titulo, asignatura, periodo, descripcion
export interface Actividad {
    id: number;
    titulo: string;
    asignatura: string;
    periodo: Date;
    descripcion: string;
    estado: string;
}
