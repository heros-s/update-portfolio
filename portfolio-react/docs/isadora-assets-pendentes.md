# Isadora (pjt1): assets pendentes

O case foi atualizado para a V2 (Google Chat). A captura do Slack e o vídeo do YouTube eram da V1 e saíram do projeto.

## Já no site

- `public/projects/isadora-fluxo-pt.svg` e `isadora-fluxo-en.svg`: diagrama do fluxo da V2, feito a partir do diagrama do briefing, só com termos genéricos. É gerado com a mesma paleta das outras figuras do site.

## Falta entregar

Todas com **dados fictícios**: nenhum nome, e-mail, ID de planilha, de space ou de credencial real.

| Asset | Formato sugerido | Onde entra |
|---|---|---|
| Card de justificativa (visão do profissional) | PNG, 16:9, ~1920 px de largura | `imagens` do pjt1, depois do diagrama |
| Card de aprovação (visão do gestor) | PNG, 16:9 | `imagens` do pjt1 |
| Resposta do agente de políticas | PNG, 16:9 | `imagens` do pjt1 |
| Vídeo curto da execução da V2 (opcional) | YouTube (embed) | campo `video` do pjt1 |

## Como incluir quando chegarem

1. Salvar em `public/projects/` (ex.: `isadora-card-justificativa.png`). Se a imagem tiver texto em PT e em EN, salvar as duas versões e usar `{locale}` no caminho, como no diagrama.
2. Acrescentar os caminhos em `imagens` do pjt1 em `app/[locale]/projetos/data/projects.json`.
3. Se for vídeo, preencher `video` com a URL de embed.
4. Remover de `midiaPendente` o item entregue. Enquanto houver itens nessa lista, o case mostra um lembrete tracejado **só em desenvolvimento** (`next dev`); em produção ele não aparece.
