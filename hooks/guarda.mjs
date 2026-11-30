// Coffee Hub OS: pede confirmação antes de comandos git que apagam trabalho.
import { readFileSync } from 'node:fs'

let entrada = {}
try { entrada = JSON.parse(readFileSync(0, 'utf8') || '{}') } catch { process.exit(0) }
const comando = entrada?.tool_input?.command ?? ''
const PERIGOSOS = [
  /git\s+push\b.*(--force\b|-f\b|--force-with-lease\b)/,
  /git\s+reset\s+.*--hard/,
  /git\s+clean\s+.*-[a-z]*f/,
  /git\s+checkout\s+.*--\s+\./,
  /git\s+branch\s+.*-D\b/,
]
if (PERIGOSOS.some((regra) => regra.test(comando))) {
  process.stdout.write(JSON.stringify({
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: 'ask',
      permissionDecisionReason: 'Coffee Hub OS: este comando git pode apagar trabalho. Confirme antes de rodar.',
    },
  }))
}
