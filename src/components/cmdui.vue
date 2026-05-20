<template>
  <div class="flex items-center justify-center p-6 font-mono">

    <div class="w-full max-w-xl rounded-2xl overflow-hidden border shadow">

      <!-- TOP BAR -->
      <div class="flex items-center gap-3 px-5 py-3 bg-gray-100 border-b">
        <div class="flex gap-2">
          <span class="w-3 h-3 rounded-full bg-red-400"></span>
          <span class="w-3 h-3 rounded-full bg-yellow-400"></span>
          <span class="w-3 h-3 rounded-full bg-green-400"></span>
        </div>

        <div class="flex-1 text-center text-xs">
          WEB — {{ cwd }}
        </div>

        <div class="text-xs">bash</div>
      </div>

      <!-- TERMINAL -->
      <div ref="outputEl" class="bg-white max-h-[300px] overflow-y-auto flex flex-col">

        <!-- OUTPUT -->
        <div class="flex-1 px-6 py-4 space-y-1 text-xs">

          <div v-for="(line, i) in history" :key="i">

            <div v-if="line.type === 'cmd'" class="flex gap-2">
              <span class="font-semibold">{{ line.prompt }}</span>
              <span>{{ line.text }}</span>
            </div>

            <div v-else-if="line.type === 'out'" v-html="line.html || line.text"></div>
            <div v-else-if="line.type === 'err'" class="text-red-500">{{ line.text }}</div>
            <div v-else-if="line.type === 'ok'" class="text-green-600">{{ line.text }}</div>

          </div>

        </div>

        <!-- INPUT -->
        <div class="flex items-center gap-2 px-6 py-4 border-t bg-white">
          <span class="font-semibold">{{ prompt }}</span>

          <input
            ref="inputEl"
            v-model="inputVal"
            @keydown.enter="runCommand"
            class="flex-1 outline-none"
          />

        </div>

      </div>

    </div>
  </div>
</template>

<script setup>
import { ref, reactive, nextTick, onMounted } from 'vue'

const inputVal = ref('')
const inputEl = ref(null)
const outputEl = ref(null)

const cwd = ref('~')
const prompt = ref('')
const history = ref([])

// --------------------
// FILE SYSTEM
// --------------------
const fs = reactive({
  '~': {
    type: 'dir',
    children: {
      about: { type: 'dir', children: { 'me.txt': { type: 'file' } } },
      projects: { type: 'dir', children: { 'list.txt': { type: 'file' } } },
      contact: { type: 'dir', children: { 'info.txt': { type: 'file' } } }
    }
  }
})

const files = {
  '~/about/me.txt': 'Hi, I am a developer & designer.',
  '~/projects/list.txt': 'Project list here...',
  '~/contact/info.txt': 'Email: your@email.com'
}

// --------------------
// HELPERS
// --------------------
const push = (type, text, html) => {
  history.value.push({ type, text, html })
  nextTick(() => {
    outputEl.value.scrollTop = outputEl.value.scrollHeight
  })
}

const updatePrompt = () => {
  prompt.value = `dev@portfolio:${cwd.value}$`
}

const resolvePath = (path) => {
  if (!path || path === '~') return '~'
  if (path === '/') return '~'

  let full = path.startsWith('~')
    ? path
    : cwd.value === '~'
      ? `~/${path}`
      : `${cwd.value}/${path}`

  const parts = full.split('/')
  const stack = []

  for (let p of parts) {
    if (!p || p === '.') continue
    if (p === '..') stack.pop()
    else stack.push(p)
  }

  return stack.join('/').replace(/^~/, '~')
}

const getNode = (path) => {
  const parts = path.replace('~', '').split('/').filter(Boolean)
  let current = fs['~']

  for (let p of parts) {
    if (!current.children[p]) return null
    current = current.children[p]
  }

  return current
}

// --------------------
// SCROLL FUNCTION
// --------------------
const scrollToSection = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

// --------------------
// COMMANDS
// --------------------
const commands = {

  help() {
    push('out', `
Welcome 👋

Basic commands:
  help        → show commands
  ls          → list files
  cd <dir>    → enter folder
  cd ..       → go back
  back        → same as cd ..
  home        → root directory
  clear       → clear terminal

Portfolio:
  about
  projects
  contact
    `)
  },

  clear() {
    history.value = []
  },

  cd(args) {
    const targetInput = args.join(' ') || ''
    const target = resolvePath(targetInput)
    const node = getNode(target)

    if (!node || node.type !== 'dir') {
      push('err', 'Folder not found')
      return
    }

    cwd.value = target
    updatePrompt()
  },

  ls() {
    const node = getNode(cwd.value)
    push('out', Object.keys(node.children).join('  '))
  },

  back() {
    commands.cd(['..'])
  },

  home() {
    commands.cd(['/'])
  },

  about() {
    commands.cd(['about'])
    push('out', `
<b>👋 About Me</b><br><br>
Developer & Designer creating modern UI.<br><br>

<button onclick="scrollToSection('about-section')">
  👉 Go to About Section
</button>
    `)
  },

  projects() {
    commands.cd(['projects'])
    push('out', `
<b>🚀 Projects</b><br><br>
• UI Dashboard System<br>
• Portfolio Web OS<br>
• Branding Systems<br><br>

<button onclick="scrollToSection('projects-section')">
  👉 Go to Projects Section
</button>
    `)
  },

  contact() {
    commands.cd(['contact'])
    push('out', `
<b>📬 Contact</b><br><br>
Email: your@email.com<br><br>

<button onclick="scrollToSection('contact-section')">
  👉 Go to Contact Section
</button>
    `)
  }
}

// --------------------
// RUN COMMAND
// --------------------
function runCommand() {
  const raw = inputVal.value.trim()
  if (!raw) return

  inputVal.value = ''
  history.value.push({ type: 'cmd', text: raw, prompt: prompt.value })

  // normalize cd..
  const normalized = raw.replace(/^cd\.\.$/, 'cd ..')

  const [cmd, ...args] = normalized.split(' ')

  if (commands[cmd]) {
    commands[cmd](args)
    return
  }

  // allow folder navigation like: "about"
  const tryPath = resolvePath(cmd)
  const node = getNode(tryPath)

  if (node && node.type === 'dir') {
    commands.cd([cmd])
    commands.ls()
  } else {
    push('err', `Unknown command`)
  }
}

// --------------------
// INIT
// --------------------
onMounted(() => {
  updatePrompt()
  window.scrollToSection = scrollToSection

  push('out', `
Welcome to WEB-OS 💻

Type "help" to begin.
Try:
  ls
  cd about
  cd ..
  clear
  `)

  inputEl.value.focus()
})
</script>