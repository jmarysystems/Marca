import { render as base } from '../crud.js';

const CONFIG = {
  "titulo": "Marcas",
  "tabela": "arm_marcas",
  "modulo": "marca",
  "singular": "marca",
  "ordem": "descricao",
  "filtro": "Código ou descrição",
  "colunas": [
    { "campo": "codigo_auxiliar", "rotulo": "Código auxiliar", "classe": "mono" },
    { "campo": "descricao", "rotulo": "Descrição" }
  ],
  "campos": [
    { "campo": "codigo_auxiliar", "rotulo": "Código auxiliar",
      "placeholder": "em branco = ID do registro" },
    { "campo": "descricao", "rotulo": "Descrição", "obrigatorio": true }
  ]
};

export function render(raiz, ctx) {
  return base(raiz, ctx, CONFIG);
}
