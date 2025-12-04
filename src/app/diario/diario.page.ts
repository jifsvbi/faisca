import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-diario',
  templateUrl: './diario.page.html',
  styleUrls: ['./diario.page.scss'],
  standalone: false
})
export class DiarioPage implements OnInit {
  
  // Variáveis principais
  activeTab: string = 'recursos';
  recursos: any[] = [];
  locais: any[] = [];
  perigos: any[] = [];
  
  // Controle do modal
  showModal: boolean = false;
  editingItem: any = null;
  
  // Dados do formulário
  formData = {
    nome: '',
    descricao: '',
    nivel: ''
  };

  ngOnInit() {
    this.carregarDados();
  }

  // Carregar dados do localStorage
  carregarDados() {
    const savedRecursos = localStorage.getItem('recursos');
    const savedLocais = localStorage.getItem('locais');
    const savedPerigos = localStorage.getItem('perigos');
    
    if (savedRecursos) this.recursos = JSON.parse(savedRecursos);
    if (savedLocais) this.locais = JSON.parse(savedLocais);
    if (savedPerigos) this.perigos = JSON.parse(savedPerigos);
  }

  // Salvar dados no localStorage
  salvarDados() {
    localStorage.setItem('recursos', JSON.stringify(this.recursos));
    localStorage.setItem('locais', JSON.stringify(this.locais));
    localStorage.setItem('perigos', JSON.stringify(this.perigos));
  }

  // Mudar aba
  mudarTab(tab: string) {
    this.activeTab = tab;
  }

  // Pegar dados da aba atual
  getDadosAtuais() {
    if (this.activeTab === 'recursos') return this.recursos;
    if (this.activeTab === 'locais') return this.locais;
    return this.perigos;
  }

  // Abrir modal para novo registro
  abrirModal() {
    this.showModal = true;
    this.editingItem = null;
    this.formData = { nome: '', descricao: '', nivel: '' };
  }

  // Abrir modal para editar
  editarRegistro(item: any) {
    this.showModal = true;
    this.editingItem = item;
    this.formData = {
      nome: item.nome,
      descricao: item.descricao,
      nivel: item.nivel || ''
    };
  }

  // Salvar novo registro
  salvarRegistro() {
    if (!this.formData.nome) return;

    const novoItem = {
      id: Date.now(),
      nome: this.formData.nome,
      descricao: this.formData.descricao,
      nivel: this.formData.nivel,
      timestamp: new Date().toLocaleString('pt-BR')
    };

    if (this.activeTab === 'recursos') {
      this.recursos.push(novoItem);
    } else if (this.activeTab === 'locais') {
      this.locais.push(novoItem);
    } else {
      this.perigos.push(novoItem);
    }

    this.salvarDados();
    this.fecharModal();
  }

  // Atualizar registro existente
  atualizarRegistro() {
    const dados = this.getDadosAtuais();
    const index = dados.findIndex(item => item.id === this.editingItem.id);
    
    if (index !== -1) {
      dados[index] = {
        ...dados[index],
        nome: this.formData.nome,
        descricao: this.formData.descricao,
        nivel: this.formData.nivel,
        timestamp: new Date().toLocaleString('pt-BR')
      };
    }

    this.salvarDados();
    this.fecharModal();
  }

  // Excluir registro
  excluirRegistro(id: number) {
    if (this.activeTab === 'recursos') {
      this.recursos = this.recursos.filter(item => item.id !== id);
    } else if (this.activeTab === 'locais') {
      this.locais = this.locais.filter(item => item.id !== id);
    } else {
      this.perigos = this.perigos.filter(item => item.id !== id);
    }
    
    this.salvarDados();
  }

  // Fechar modal
  fecharModal() {
    this.showModal = false;
    this.editingItem = null;
    this.formData = { nome: '', descricao: '', nivel: '' };
  }

  // Cor do nível de ameaça
  getCorNivel(nivel: string) {
    if (nivel === 'baixo') return 'nivel-baixo';
    if (nivel === 'medio') return 'nivel-medio';
    if (nivel === 'alto') return 'nivel-alto';
    return '';
  }
}
