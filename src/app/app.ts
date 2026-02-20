import { Component, signal } from '@angular/core';
import { PedidoComponent } from './pedido/pedido.component';

@Component({
  selector: 'app-root',
  imports: [PedidoComponent],
  standalone: true,
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('frontend-pedidos');
}

