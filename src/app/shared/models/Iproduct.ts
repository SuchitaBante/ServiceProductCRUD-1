export interface Iproduct {
    productId: string;
    productName: string;
    brand: string;
    price: number;
}
export interface Ires<T>{
    msg:string;
    data: T
}