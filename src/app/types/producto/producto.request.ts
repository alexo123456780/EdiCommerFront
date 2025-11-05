export interface ProductoPostRequest {

    txtnombre: string;
    txtfoto?: File | null;
    dprecio: number;
    istock: number;
    iidcategoria: number;
}


export interface ProductoPutRequest {

    txtnombre: string;
    txtfoto?: File | null;
    dprecio: number;
    istock: number;

}


export interface ProductoDeleteRequest {

    bactivo: boolean;

}

