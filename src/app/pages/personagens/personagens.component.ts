import { Component } from '@angular/core';
import { Personagem } from '../../models/personagem.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PersonagemService } from '../../services/personagem.service';

@Component({
  selector: 'app-personagens',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './personagens.component.html',
  styleUrl: './personagens.component.css'
})
export class PersonagensComponent {
  personagem: Personagem = { nome: '', raca: '', nivel: 1, cor: '#fffff', imagem: '' };
  personagens: Personagem[] = [];
  editandoId: number | null = null;

  constructor(private personagemService: PersonagemService) {}

  ngOnInit() {
    this.personagens = this.personagemService.listar();
  }

  salvar() {
    if (this.editandoId != null) {
      this.personagemService.atualizar(this.editandoId, this.personagem);
      this.editandoId = null;
    } else {
      this.personagemService.adicionar(this.personagem);
    }
    this.limparFormulario();
  }

  editar(personagem: Personagem) {
    this.personagem = { ...personagem };
    this.editandoId = personagem.id!;
  }

  remover(id: number) {
    this.personagemService.remover(id);
  }

  limparFormulario() {
    this.personagem = { nome: '', raca: '', nivel: 1, cor: '#ffffff', imagem: '' };
  }
}
