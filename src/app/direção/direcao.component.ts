import { Component, OnInit } from '@angular/core';
import data from '../../../data.json';

interface Documento {
  id: number;
  documento: string;
  data: string;
}

@Component({
  selector: 'app-direcao',
  standalone: false,
  templateUrl: './direcao.component.html',
  styleUrls: ['./direcao.component.css']
})
export class DirecaoComponent implements OnInit {
  documentos: Documento[] = [];
  novoDocumento: Documento = { id: 0, documento: '', data: '' };
  showModal = false;

  ngOnInit() {
    this.documentos = data.direcao;
  }

  abrirModal() {
    this.showModal = true;
  }

  fecharModal() {
    this.showModal = false;
    this.novoDocumento = { id: 0, documento: '', data: '' };
  }

  adicionarDocumento() {
    if (this.novoDocumento.documento && this.novoDocumento.data) {
      this.novoDocumento.id = this.documentos.length + 1;
      this.documentos.push({ ...this.novoDocumento });
      this.fecharModal();
    }
  }

  excluirDocumento(id: number) {
    this.documentos = this.documentos.filter(doc => doc.id !== id);
  }
}
