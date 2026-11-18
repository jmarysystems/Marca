# Marca

Cadastro de marcas dos produtos, no mesmo estilo de Categorias.

Campos: **código auxiliar** (em branco = ID do registro) e **descrição**.

## Banco

Tabela `arm_marcas` — código auxiliar e descrição únicos (sem diferenciar
maiúsculas), no mesmo projeto Supabase dos outros sistemas.

## Permissões

Módulo `marca` do Controle de Acesso.

## Rodar localmente

```bash
python -m http.server 5500
```
