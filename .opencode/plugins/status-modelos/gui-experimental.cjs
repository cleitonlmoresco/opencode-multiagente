const { Plugin, ComposerPill } = require("@opencode/plugin/gui")
const { createSignal } = require("solid-js")

// A lista de modelos indisponíveis vem de ctx.options (config local, nunca versionada).
// Formato: { "indisponiveis": ["provider/modelo", ...] }
exports.default = Plugin.define({
  id: "status-modelos",
  setup(ctx) {
    const ruins = Array.isArray(ctx.options?.indisponiveis) ? ctx.options.indisponiveis : []
    const [disponiveis, setDisponiveis] = createSignal(0)

    const atualizar = async () => {
      try {
        const r = await ctx.client.model.list()
        const modelos = Array.isArray(r?.data) ? r.data : []
        setDisponiveis(modelos.filter((m) => m.enabled !== false && m.status === "active").length)
      } catch {
        setDisponiveis(0)
      }
    }
    void atualizar()
    const timer = setInterval(() => void atualizar(), 60_000)

    ctx.add(ComposerPill, {
      id: "status-modelos",
      show: () => ({
        label: "Modelos 🟢" + disponiveis() + " 🔴" + ruins.length,
        title: "Disponibilidade dos modelos",
        tone: ruins.length ? "warning" : "success",
        rows: ruins.map((ref) => ({
          id: ref,
          label: "🔴 " + ref,
          tone: "danger",
          detail: "indisponível",
        })),
      }),
    })

    return () => clearInterval(timer)
  },
})