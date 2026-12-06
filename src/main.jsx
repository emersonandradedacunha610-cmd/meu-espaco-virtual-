import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Activity, Bell, Bot, CalendarDays, ChevronDown, CircleHelp,
  Clock3, LayoutDashboard, ListTodo, Settings, Users, X
} from 'lucide-react'
import './styles.css'

const initialAgents = [
  { id: 1, name: 'Atlas', role: 'Analista', status: 'online', task: 'Analisar concorrência', color: '#8b5cf6' },
  { id: 2, name: 'Nova', role: 'Designer', status: 'online', task: 'Criar mockup da campanha', color: '#ec4899' },
  { id: 3, name: 'Orion', role: 'Desenvolvedor', status: 'online', task: 'Corrigir bugs da semana', color: '#06b6d4' },
  { id: 4, name: 'Maya', role: 'Marketing', status: 'offline', task: 'Planejar próximos posts', color: '#f97316' },
]

const initialTasks = [
  { id: 1, title: 'Analisar concorrência', agent: 'Atlas', status: 'Em progresso', due: 'Hoje', priority: 'Alta' },
  { id: 2, title: 'Criar mockup da campanha', agent: 'Nova', status: 'Em progresso', due: 'Hoje', priority: 'Alta' },
  { id: 3, title: 'Corrigir bugs da semana', agent: 'Orion', status: 'Pendente', due: 'Amanhã', priority: 'Média' },
  { id: 4, title: 'Planejar próximos posts', agent: 'Maya', status: 'Concluída', due: 'Hoje', priority: 'Baixa' },
]

const meetings = [
  { time: '09:30', title: 'Alinhamento semanal', people: 'Equipe virtual' },
  { time: '14:00', title: 'Revisão de campanhas', people: 'Nova e Maya' },
  { time: '16:30', title: 'Planejamento técnico', people: 'Orion e Atlas' },
]

function App() {
  const [agents, setAgents] = useState(() => JSON.parse(localStorage.getItem('agents')) || initialAgents)
  const [tasks, setTasks] = useState(() => JSON.parse(localStorage.getItem('tasks')) || initialTasks)
  const [modal, setModal] = useState(null)
  const [query, setQuery] = useState('')

  useEffect(() => localStorage.setItem('agents', JSON.stringify(agents)), [agents])
  useEffect(() => localStorage.setItem('tasks', JSON.stringify(tasks)), [tasks])

  const filteredTasks = useMemo(() => tasks.filter(task =>
    `${task.title} ${task.agent}`.toLowerCase().includes(query.toLowerCase())
  ), [tasks, query])

  function addTask(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setTasks(items => [...items, {
      id: Date.now(),
      title: data.get('title'),
      agent: data.get('agent'),
      status: 'Pendente',
      due: data.get('due') || 'Sem prazo',
      priority: data.get('priority'),
    }])
    setModal(null)
  }

  function addAgent(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setAgents(items => [...items, {
      id: Date.now(), name: data.get('name'), role: data.get('role'),
      status: 'online', task: 'Aguardando tarefa', color: '#22c55e'
    }])
    setModal(null)
  }

  const completed = tasks.filter(task => task.status === 'Concluída').length

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><Bot size={20} /></span><strong>Meu Espaço</strong></div>
        <nav>
          <button className="nav-item active"><LayoutDashboard size={18} />Visão geral</button>
          <button className="nav-item"><Users size={18} />Agentes</button>
          <button className="nav-item"><ListTodo size={18} />Tarefas</button>
          <button className="nav-item"><CalendarDays size={18} />Reuniões</button>
        </nav>
        <div className="sidebar-bottom">
          <button className="nav-item"><Settings size={18} />Configurações</button>
          <button className="nav-item"><CircleHelp size={18} />Ajuda</button>
          <div className="profile"><span className="avatar">E</span><div><strong>Emerson</strong><small>Administrador</small></div><ChevronDown size={16} /></div>
        </div>
      </aside>

      <main>
        <header>
          <div><p className="eyebrow">VISÃO GERAL</p><h1>Bom dia, Emerson</h1></div>
          <div className="header-actions"><button className="icon-button"><Bell size={19} /></button><button className="primary-button" onClick={() => setModal('task')}>+ Nova tarefa</button></div>
        </header>

        <section className="stats-grid">
          <article><div className="stat-icon violet"><Users size={20} /></div><div><span>Agentes ativos</span><strong>{agents.filter(a => a.status === 'online').length}</strong><small><b>+1</b> esta semana</small></div></article>
          <article><div className="stat-icon cyan"><ListTodo size={20} /></div><div><span>Tarefas abertas</span><strong>{tasks.length - completed}</strong><small>{completed} concluídas</small></div></article>
          <article><div className="stat-icon orange"><Clock3 size={20} /></div><div><span>Horas poupadas</span><strong>32h</strong><small><b>+8h</b> esta semana</small></div></article>
          <article><div className="stat-icon green"><Activity size={20} /></div><div><span>Produtividade</span><strong>94%</strong><small><b>+4%</b> esta semana</small></div></article>
        </section>

        <div className="dashboard-grid">
          <section className="panel agents-panel">
            <div className="panel-heading"><div><p class="eyebrow">EQUIPE</p><h2>Agentes virtuais</h2></div><button className="text-button" onClick={() => setModal('agent')}>Adicionar</button></div>
            <div className="agent-list">{agents.map(agent => (
              <article className="agent-card" key={agent.id}>
                <div className="agent-avatar" style={{ background: agent.color }}>{agent.name[0]}<span className={agent.status} /></div>
                <div className="agent-info"><strong>{agent.name}</strong><span>{agent.role}</span><small>{agent.task}</small></div>
                <span className="status-pill">{agent.status === 'online' ? 'Ativo' : 'Offline'}</span>
              </article>
            ))}</div>
          </section>

          <section className="panel meeting-panel">
            <div className="panel-heading"><div><p className="eyebrow">AGENDA</p><h2>Próximas reuniões</h2></div><button className="icon-button"><CalendarDays size={18} /></button></div>
            <div className="meeting-list">{meetings.map(meeting => (
              <article key={meeting.time}><time>{meeting.time}</time><div><strong>{meeting.title}</strong><span>{meeting.people}</span></div></article>
            ))}</div>
          </section>

          <section className="panel tasks-panel">
            <div className="panel-heading"><div><p className="eyebrow">TRABALHO</p><h2>Tarefas recentes</h2></div><input className="search" value={query} onChange={e => setQuery(e.target.value)} placeholder="Buscar tarefa" /></div>
            <div className="task-table">
              <div className="task-row task-header"><span>Tarefa</span><span>Responsável</span><span>Status</span><span>Prazo</span></div>
              {filteredTasks.map(task => (
                <div className="task-row" key={task.id}><strong>{task.title}</strong><span>{task.agent}</span><span><b className={`status ${task.status.replace(' ', '-').toLowerCase()}`}>{task.status}</b></span><span>{task.due}</span></div>
              ))}
            </div>
          </section>
        </div>
      </main>

      {modal && <div className="overlay" onMouseDown={() => setModal(null)}>
        <div className="modal" onMouseDown={e => e.stopPropagation()}>
          <div className="modal-heading"><h2>{modal === 'task' ? 'Nova tarefa' : 'Novo agente'}</h2><button className="icon-button" onClick={() => setModal(null)}><X size={18} /></button></div>
          {modal === 'task' ? <form onSubmit={addTask}>
            <label>Título<input name="title" required placeholder="Descreva a tarefa" /></label>
            <label>Responsável<select name="agent">{agents.map(agent => <option key={agent.id}>{agent.name}</option>)}</select></label>
            <div className="form-row"><label>Prazo<input name="due" placeholder="Ex.: Amanhã" /></label><label>Prioridade<select name="priority"><option>Alta</option><option>Média</option><option>Baixa</option></select></label></div>
            <button className="primary-button wide">Criar tarefa</button>
          </form> : <form onSubmit={addAgent}>
            <label>Nome<input name="name" required placeholder="Nome do agente" /></label>
            <label>Função<input name="role" required placeholder="Ex.: Assistente" /></label>
            <button className="primary-button wide">Adicionar agente</button>
          </form>}
        </div>
      </div>}
    </div>
  )
}

createRoot(document.getElementById('root')).render(<App />)
