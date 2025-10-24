import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms'; // 👈 IMPORTAÇÃO NOVA
import data from '../../data.json';

interface Funcionario {
  id: number;
  nome: string;
  telefone: string;
  sexo: string;
  estadoCivil: string;
  cidade: string;
  endereco: string;
  raca: string;
  dataNascimento: string;
  cpf: string;
  pis: string;
  grauEscolaridade: string;
  cnpj: string;
  dataAdmissao: string;
  cargo: string;
  horario: string;
  dataExame: string;
  contratoExperiencia: string;
  informacoesAdicionais: string;
  promocoes: string;
  observacoes: string;
}

@Component({
  selector: 'app-funcionarios',
  standalone: false,
  templateUrl: './funcionarios.component.html',
  styleUrls: ['./funcionarios.component.css']
})
export class FuncionariosComponent implements OnInit {
  funcionarios: Funcionario[] = [];
  funcionarioSelecionado?: Funcionario;
  abaAtiva = 'dados';
  busca = '';
  showModal = false;
  
  // O objeto 'novoFuncionario' não é mais necessário para o modal (será substituído pelo formGroup)
  // novoFuncionario: Funcionario = {} as Funcionario; 

  // NOVO: Para o formulário reativo
  funcionarioForm!: FormGroup; 

  // Injetar FormBuilder no construtor
  constructor(private fb: FormBuilder) { 
    // Inicializa o formulário com os campos que você definiu no HTML do modal
    this.funcionarioForm = this.fb.group({
        Nome: ['', Validators.required], // Deve bater com formControlName="Nome"
        dataNascimento: [''],
        sexo: [''],
        estadoCivil: [''],
        cpf: [''],
        pis: ['']
    });
  }

  ngOnInit() {
    this.funcionarios = data.funcionarios;
  }

  selecionar(func: Funcionario) {
    this.funcionarioSelecionado = func;
    // Preenche o formulário com os dados do funcionário selecionado para EDIÇÃO
    this.funcionarioForm.patchValue({
        Nome: func.nome,
        dataNascimento: func.dataNascimento,
        sexo: func.sexo,
        estadoCivil: func.estadoCivil,
        cpf: func.cpf,
        pis: func.pis
    });
  }

  filtrarFuncionarios() {
    return this.funcionarios.filter(f => f.nome.toLowerCase().includes(this.busca.toLowerCase()));
  }

  abrirModal() {
    // Se for para CADASTRAR, você deve limpar o formulário antes.
    this.funcionarioForm.reset(); // Limpa todos os campos
    this.showModal = true;
  }

  fecharModal() {
    this.showModal = false;
    // Opcional: Limpar seleção se o modal for de edição e for cancelado
    this.funcionarioSelecionado = undefined; 
  }

  // Esta função precisa ser adaptada para SALVAR (seja cadastro ou edição)
  salvarFuncionario() {
    if (this.funcionarioForm.valid) {
        const dados = this.funcionarioForm.value;

        if (this.funcionarioSelecionado) {
            // 1. Modo EDIÇÃO: Atualiza o funcionário existente
            this.funcionarioSelecionado.nome = dados.Nome;
            this.funcionarioSelecionado.dataNascimento = dados.dataNascimento;
            // ... atualize todos os outros campos que você mapeou ...
            this.funcionarioSelecionado.sexo = dados.sexo;
            this.funcionarioSelecionado.estadoCivil = dados.estadoCivil;
            this.funcionarioSelecionado.cpf = dados.cpf;
            this.funcionarioSelecionado.pis = dados.pis;
            
            // Se você precisar editar outros campos, precisará adicionar mais lógica aqui.
        } else {
            // 2. Modo CADASTRO: Cria um novo (você precisará popular os outros campos que faltam!)
            const novoId = this.funcionarios.length > 0 ? Math.max(...this.funcionarios.map(f => f.id)) + 1 : 1;
            
            const novoFuncionario: Funcionario = {
                id: novoId,
                nome: dados.Nome,
                dataNascimento: dados.dataNascimento,
                sexo: dados.sexo,
                estadoCivil: dados.estadoCivil,
                cpf: dados.cpf,
                pis: dados.pis,
                // CAMPOS OBRIGATÓRIOS FALTANDO NO FORMULÁRIO:
                telefone: '', cargo: '', cidade: '', endereco: '', raca: '', grauEscolaridade: '', cnpj: '',
                dataAdmissao: '', horario: '', dataExame: '', contratoExperiencia: '', informacoesAdicionais: '', promocoes: '', observacoes: ''
            };
            this.funcionarios.push(novoFuncionario);
        }

        this.fecharModal();
    }
  }

  excluirFuncionario(id: number) {
    this.funcionarios = this.funcionarios.filter(f => f.id !== id);
    if (this.funcionarioSelecionado?.id === id) {
      this.funcionarioSelecionado = undefined;
    }
  }
}