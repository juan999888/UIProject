/*
{
  "name": "string",
  "apellido": "string",
  "numeroDocumento": 0,
  "email": "string",
  "password": "string",
  "fechacreacion": "2026-01-16T00:24:28.995Z",
  "rolId": 0,
  "documentTypeId": 0
}
*/
export interface Register {
    name:string;
    apellido:string;
    numeroDocumento:number;
    email:string;
    password:string;
    fechacreacion:Date;
    rolId:number;
    documentTypeId:number;
}