// Half de janela (plugin GUI contrato 1.x).
// Le a lista de indisponiveis de options.indisponiveis e tambem detecta o
// prefixo 🔴 que o half de servidor aplica ao nome do modelo.
const plugin = require("@opencode/plugin")

module.exports = plugin.defineWindow((ctx) => {
  const Models = ctx.GetService("Models")

  const chave = (m) => m.providerId + "/" + m.modelId

  const listaRuins = () => {
    const opts = ctx.options && Array.isArray(ctx.options.indisponiveis) ? ctx.options.indisponiveis : []
    return new Set(opts)
  }

  const ehRuim = (m, ruins) => ruins.has(chave(m)) || String(m.name || "").startsWith("🔴")

  const aplicarBadges = () => {
    const ruins = listaRuins()
    const modelos = Models.List() || []
    const badges = modelos.map((m) => {
      const ruim = ehRuim(m, ruins)
      return { providerId: m.providerId, modelId: m.modelId, label: ruim ? "🔴" : "🟢", critical: ruim }
    })
    Models.SetBadges(badges)
  }

  aplicarBadges()
  Models.Changed.Connect(() => aplicarBadges())

  ctx.AddComposerPill({
    id: "status-modelos",
    show: () => {
      const ruins = listaRuins()
      const modelos = Models.List() || []
      const vermelhos = modelos.filter((m) => ehRuim(m, ruins))
      const verdes = modelos.length - vermelhos.length
      return {
        label: "Modelos 🟢" + verdes + " 🔴" + vermelhos.length,
        title: "Disponibilidade dos modelos",
        tone: vermelhos.length ? "warning" : "success",
        rows: vermelhos.map((m) => ({
          id: chave(m),
          label: "🔴 " + chave(m),
          tone: "danger",
          detail: "indisponível",
        })),
      }
    },
  })
})