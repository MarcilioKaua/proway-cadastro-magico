import { Injectable } from '@angular/core';
import { Personagem } from '../models/personagem.model';

@Injectable({
  providedIn: 'root'
})
export class PersonagemService {
  private personagens: Personagem[] =[];
  private nextId = 1;

  listar(): Personagem[] {
    return this.personagens;
  }

  adicionar(personagem: Personagem): void {
    personagem.id = this.nextId++;
    this.personagens.push({ ...personagem });
  }

  atualizar(id: number, personagemAtualizado: Personagem): void {
    const index = this.personagens.findIndex(p => p.id == id);
    if (index !== -1) {
      this.personagens[index] = { ...personagemAtualizado, id };
    }
  }

  remover(id: number): void {
    const index = this.personagens.findIndex(p => p.id === id);
    if (index !== -1) {
      this.personagens.splice(index, 1);
    }
  }
}
