/**
 * Marca o nome de cada modelo no seletor:
 *   🟢 = disponível, 🔴 = indisponível.
 * Nenhum modelo é ocultado: a lista só colore o nome.
 * A lista de indisponíveis vem de ~/.config/opencode/status-modelos.json
 * (ou de options.indisponiveis, se configurado). Nada é versionado.
 */
import { readFileSync } from "node:fs"
import { join } from "node:path"

const PREFIXO = /^[🟢🔴]\s*/

function nomeBase(nome: unknown): string {
  return String(nome ?? "").replace(PREFIXO, "")
}

function lerIndisponiveis(options: any): string[] {
  const deOptions = Array.isArray(options?.indisponiveis) ? options.indisponiveis : []
  if (deOptions.length) return deOptions
  try {
    const arquivo = join(process.env.USERPROFILE ?? "", ".config", "opencode", "status-modelos.json")
    const dados = JSON.parse(readFileSync(arquivo, "utf8"))
    return Array.isArray(dados?.indisponiveis) ? dados.indisponiveis : []
  } catch {
    return []
  }
}

export default {
  id: "status-modelos",
  async setup(ctx: any) {
    const ruins = new Set<string>(lerIndisponiveis(ctx.options))
    await ctx.model.transform((editor: any) => {
      for (const modelo of editor.list()) {
        const chave = `${modelo.providerID}/${modelo.id}`
        const alvo = `${ruins.has(chave) ? "🔴" : "🟢"} ${nomeBase(modelo.name)}`
        if (modelo.name !== alvo) {
          editor.update(modelo.providerID, modelo.id, (draft: any) => { draft.name = alvo })
        }
      }
    })
    console.log(`[status-modelos] ${ruins.size} modelos marcados como indisponíveis`)
  },
}