import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PedidoService } from '../services/pedido.service';
import { Pedido } from './pedido';

@Component({
  selector: 'app-pedido',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pedido.html',
  styleUrl: './pedido.css'
})
export class PedidoComponent implements OnInit {

  pedidos: Pedido[] = [];
  pedido: Pedido = this.nuevoPedido();
  modoEdicion: boolean = false;
  mostrarModal: boolean = false;
  mensajeExito: string = '';

  constructor(private pedidoService: PedidoService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.cargarPedidos();
  }

  nuevoPedido(): Pedido {
    return { cliente: '', descripcion: '', cantidad: 0, total: 0, fecha: '' };
  }

  cargarPedidos(): void {
    this.pedidoService.getAll().subscribe({
      next: (data) => {
        this.pedidos = data;
        this.cdr.detectChanges();
      },
      error: (err) => console.error('Error al cargar pedidos', err)
    });
  }

  abrirModalNuevo(): void {
    this.pedido = this.nuevoPedido();
    this.modoEdicion = false;
    this.mostrarModal = true;
  }

  abrirModalEditar(p: Pedido): void {
    this.pedido = { ...p };
    this.modoEdicion = true;
    this.mostrarModal = true;
  }

  cerrarModal(): void {
    this.mostrarModal = false;
  }

  guardar(): void {
    if (this.modoEdicion && this.pedido.id) {
      this.pedidoService.update(this.pedido.id, this.pedido).subscribe({
        next: () => { this.cargarPedidos(); this.cerrarModal(); this.mostrarMensaje('Pedido actualizado'); }
      });
    } else {
      this.pedidoService.create(this.pedido).subscribe({
        next: () => { this.cargarPedidos(); this.cerrarModal(); this.mostrarMensaje('Pedido creado'); }
      });
    }
  }

  eliminar(id: number): void {
    if (confirm('¿Desea eliminar este pedido?')) {
      this.pedidoService.delete(id).subscribe({
        next: () => { this.cargarPedidos(); this.mostrarMensaje('Pedido eliminado'); }
      });
    }
  }

  mostrarMensaje(msg: string): void {
    this.mensajeExito = msg;
    setTimeout(() => this.mensajeExito = '', 3000);
  }
}