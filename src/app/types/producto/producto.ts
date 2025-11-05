import { Categoria } from "../categoria/categoria";

export interface Producto {
    iid: number;
    txtnombre: string;
    txtfoto?: string | null;
    dprecio: number;
    istock: number;
    iidcategoria: number;
    bactivo: boolean;
    created_at: string;
    updated_at: string;
    categoria: Categoria;

}