import { Component } from '@angular/core';
import { ItemMagico } from '../../models/item-magico.model';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ItemMagicoService } from '../../services/item-magico.service';

@Component({
  selector: 'app-itens-magicos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './itens-magicos.component.html',
  styleUrl: './itens-magicos.component.css'
})
export class ItensMagicosComponent {
  itens: ItemMagico[] = [];
  editando = false;
  itemEdicaoId: number | null = null;

  item: Omit<ItemMagico, 'id'> = {
    nome: '',
    tipo: '',
    poder: 0,
    imagem: ''
  }

  constructor(private itemService: ItemMagicoService) {
    this.atualizarLista();
  }

  salvar() {
    if (this.editando && this.itemEdicaoId !== null) {
      this.itemService.editar(this.itemEdicaoId, this.item);
      this.resetarVariaveisEdicao()
    } else {
      this.itemService.adicionar(this.item);
    }
    this.limparFormulario();
    this.atualizarLista();
  }

  editarItem(item: ItemMagico) {
    this.item = { ...item };
    this.itemEdicaoId = item.id;
    this.editando = true;
  }

  removerItem(id: number) {
    this.itemService.remover(id);
    this.atualizarLista();
  }

  atualizarLista() {
    this.itens = this.itemService.listar();
  }

  resetarVariaveisEdicao() {
    this.editando = false;
    this.itemEdicaoId = null;
  }

  cancelarEdicao() {
    this.editando = false;
    this.itemEdicaoId = null;
    this.limparFormulario();
  }

  limparFormulario() {
    this.item = { nome: '', tipo: '', poder: 0, imagem: '' };
  }
}
