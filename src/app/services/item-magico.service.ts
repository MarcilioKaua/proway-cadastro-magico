import { Injectable } from '@angular/core';
import { ItemMagico } from '../models/item-magico.model';

@Injectable({
  providedIn: 'root'
})
export class ItemMagicoService {
  private itensMagicos: ItemMagico[] = [];
  private nextId = 1;

  listar(): ItemMagico[] {
    return this.itensMagicos;
  }

  adicionar(item: Omit<ItemMagico, 'id'>) {
    const novoItem: ItemMagico = { id: this.nextId++, ...item };
    this.itensMagicos.push(novoItem);
  }

  editar(id: number, itemAtualizado: Omit<ItemMagico, 'id'>) {
    const index = this.itensMagicos.findIndex(i => i.id === id);
    if (index !== -1) {
      this.itensMagicos[index] = { id, ...itemAtualizado };
    }
  }

  remover(id: number) {
    this.itensMagicos = this.itensMagicos.filter(i => i.id !== id);
  }

  buscarPorId(id: number): ItemMagico | undefined {
    return this.itensMagicos.find(i => i.id === id);
  }
}
