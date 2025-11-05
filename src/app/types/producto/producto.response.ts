import { Producto } from "./producto";

export interface ProductoResponse {
    status: boolean;
    message: string;
    data: Producto;
    code: number;
}


export interface ProductoResponseCollection {

    status: boolean;
    message: string;
    data: Producto[];
    code: number;

}