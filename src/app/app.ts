import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { Home } from './components/home/home';
import { Tarefa } from './models/tarefa.model';
import { Acao } from './models/acao.model';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Home],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Cria uma lista para armazenar todas as tarefas
  protected readonly listaDeTarefas = signal<Tarefa[]>([]);

  // Enumerar tipos de ações
  protected readonly tipoAcao: WritableSignal<Acao> = signal<Acao>(Acao.Visualizacao);

  // Criar formulario
  formularioTarefa = new FormGroup({
    id: new FormControl({
      value: '',
      disabled: true,
    }),
    nome: new FormControl(
      {
        value: '',
        disabled: true,
      },
      [Validators.required]
    ),
    status: new FormControl(
      {
        value: '',
        disabled: true,
      },
      [Validators.required]
    ),
  });

  // Identificar tarefa selecionada
  protected readonly tarefaSelecionada = new FormControl();

  // construtor
  constructor() {
    // Observador de mudança em tarefa selecionada
    this.tarefaSelecionada.valueChanges.subscribe((id) => {
      // localizar tarefa selecionada
      const buscarTarefa = this.listaDeTarefas().filter((t) => t.id === id);
      if (buscarTarefa.length === 0) return;
      // passar tarefa para o formulário
      const tarefa: Tarefa = buscarTarefa[0];
      this.formularioTarefa.setValue({
        id: tarefa.id.toString(),
        nome: tarefa.nome,
        status: tarefa.status,
      });
      // Habilitar edição
      this.mudarTipoAcao(Acao.Edicao);
    });
  }

  // Mudar tipo de ação
  // Habilitar/Desabilidar campos do formulário
  mudarTipoAcao(acao: Acao): void {
    this.tipoAcao.set(acao);
    //
    if (this.tipoAcao() === Acao.Visualizacao) {
      this.formularioTarefa.disable();
      this.formularioTarefa.reset();
      this.tarefaSelecionada.setValue(null);
    }
    //
    if (this.tipoAcao() === Acao.Adicao) {
      this.formularioTarefa.get('nome')?.enable();
      this.formularioTarefa.patchValue({
        status: 'pendente',
      });
    }
    //
    if (this.tipoAcao() === Acao.Edicao) {
      this.formularioTarefa.get('nome')?.enable();
      this.formularioTarefa.get('status')?.enable();
    }
  }

  // Adicionar Tarefa
  adicionarTarefa(): void {
    this.listaDeTarefas.update((tarefa) => [
      ...tarefa,
      {
        id: Date.now(),
        nome: this.formularioTarefa!.get('nome')?.value ?? '',
        status: this.formularioTarefa.get('status')?.value ?? '',
      },
    ]);
    //
    this.mudarTipoAcao(Acao.Visualizacao);
  }

  // Editar tarefa
  editarTarefa(): void {
    this.listaDeTarefas.update((tarefas) =>
      tarefas.map((tarefa) =>
        tarefa.id === this.tarefaSelecionada.value
          ? {
              ...tarefa,
              nome: this.formularioTarefa.get('nome')?.value ?? '',
              status: this.formularioTarefa.get('status')?.value ?? '',
            }
          : tarefa
      )
    );

    this.mudarTipoAcao(Acao.Visualizacao)
  }

  // Deletar Tarefa
  deletarTarefa(id: number) {
    const tarefas = this.listaDeTarefas().filter((t) => t.id !== id)
    this.listaDeTarefas.set(tarefas)
  }
}
