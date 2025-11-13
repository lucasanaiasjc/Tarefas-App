import { Component, EventEmitter, Input, Output, signal, WritableSignal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Tarefa } from '../../models/tarefa.model';
import { Acao } from '../../models/acao.model';

@Component({
  selector: 'app-home',
  imports: [ReactiveFormsModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  readonly Acao = Acao

  @Input()
  tipoAcao!: Acao;

  @Input()
  listaDeTarefas!: Tarefa[];

  @Input()
  formularioTarefa!: FormGroup;

  @Input()
  tarefaSelecionada!: FormControl;

  @Output()
  mudarAcao = new EventEmitter<Acao>();

  @Output()
  adicionar = new EventEmitter<void>();

  @Output()
  editar = new EventEmitter<void>();

  @Output()
  deletar = new EventEmitter<number>();

  mudarTipoAcao(acao: Acao) {
    this.mudarAcao.emit(acao)
  }

  adicionarTarefa() {
    this.adicionar.emit();
  }

  editarTarefa() {
    this.editar.emit();
  }

  deletarTarefa(id: number) {
    this.deletar.emit(id)
  }
}
