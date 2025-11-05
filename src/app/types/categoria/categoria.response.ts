import { Categoria } from "./categoria";

export interface CategoriaResponse {
    status: boolean;
    message: string;
    data: Categoria;
    code: number;
}



export interface CategoriaResponseCollection {
    status: boolean;
    message: string;
    data: Categoria[];
    code: number;

}