export interface Pedido {
  id?: number;
  cliente: string;
  descripcion: string;
  cantidad: number;
  total: number;
  fecha: string;
}