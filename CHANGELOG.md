# Changelog

## v0.1.0 - 2026-12-09

Primeira versao publica do roster multiagente para OpenCode V2.

### Agentes
- `maestro` (primary) que classifica, delega e consolida; nao edita arquivos.
- Especialistas: `explorador`, `implementador`, `testador`, `documentador`,
  `pesquisador`, `revisor`, `auditor`, `guardiao`.
- Fronteiras explicitas: quem edita nao revisa; quem revisa nao edita.

### Protocolo
- `PROTOCOLO_AGENTES.md` com contrato de handoff (`TAREFA`/`RELATORIO`),
  exigencia de prova (`caminho:linha`, fonte + pagina, comando + saida) e
  definicao de pronto.
- Prefixo obrigatorio `[<agente>]` em toda resposta.

### Plugins
- `escalada`: falha repetida de ferramenta eleva o modelo da sessao.
- `cota`: detecta `429`/`402`/limite diario, veta retry, bloqueia o modelo por
  cooldown persistido e troca para fallback configurado ou alternativa
  automatica (gratuita primeiro, outro provider preferencial).
- `roteador`: resolve o modelo de cada agente por papel (`barato`,
  `raciocinio`, `visao`, `critico`) sem versionar IDs de modelo.
- `status-modelos`: pill no compositor (`verde`/`vermelho`) e prefixo no nome
  dos modelos; nenhum modelo e ocultado.

### Comandos
- `/fluxo`, `/revisar`, `/auditar`, `/implementar`, `/pesquisar`, `/garantia`.

### Distribuicao
- Fonte unica em `.opencode/`; outros projetos usam junctions via
  `scripts/sincronizar-maestro.ps1` (chave `autoAtualizacao`).
- `opencode.json` local e ignorado pelo git; o example versionado nao ativa
  `default_agent`.

### Testes
- `node --test .opencode/plugins/roteador/logica.test.mjs .opencode/plugins/cota/logica.test.mjs .opencode/plugins/escalada/index.test.mjs`
  cobre roteamento por papel, deteccao de cota, fallback e escalada.

### Licenca
- GPL-3.0 (ver `LICENSE`); copyright em `NOTICE`.