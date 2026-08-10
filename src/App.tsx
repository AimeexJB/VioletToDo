import { useEffect, useMemo, useState } from 'react'
import { Check, CheckCircle2, ChevronDown, Circle, ListChecks, Pencil, Plus, Settings2, Trash2 } from 'lucide-react'

type Task = { id: number; title: string; completed: boolean; category: string }
type Filter = 'all' | 'active' | 'done'

const starterTasks: Task[] = [
  { id: 1, title: 'Plan a joyful week', completed: true, category: 'Personal' },
  { id: 2, title: 'Finish project proposal', completed: false, category: 'Work' },
  { id: 3, title: 'Pick up fresh flowers', completed: false, category: 'Home' },
]
const defaultCategories = ['Today', 'Personal', 'Work', 'Home']

function App() {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('violet-tasks')
    return saved ? JSON.parse(saved) : starterTasks
  })
  const [draft, setDraft] = useState('')
  const [filter, setFilter] = useState<Filter>('all')
  const [categories, setCategories] = useState<string[]>(() => {
    const savedCategories = localStorage.getItem('violet-categories')
    if (savedCategories) return JSON.parse(savedCategories)
    const savedTasks = localStorage.getItem('violet-tasks')
    const taskCategories = savedTasks ? JSON.parse(savedTasks).map((task: Task) => task.category) : starterTasks.map(task => task.category)
    return [...new Set([...defaultCategories, ...taskCategories])]
  })
  const [selectedCategory, setSelectedCategory] = useState('Today')
  const [showCategoryManager, setShowCategoryManager] = useState(false)
  const [newCategory, setNewCategory] = useState('')
  const [categoryToEdit, setCategoryToEdit] = useState('Today')
  const [renamedCategory, setRenamedCategory] = useState('Today')
  const [announcement, setAnnouncement] = useState('')

  useEffect(() => localStorage.setItem('violet-tasks', JSON.stringify(tasks)), [tasks])
  useEffect(() => localStorage.setItem('violet-categories', JSON.stringify(categories)), [categories])

  const remaining = tasks.filter(task => !task.completed).length
  const visibleTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filter === 'all') return true
      if (filter === 'active') return !task.completed
      return task.completed
    })
  }, [tasks, filter])

  function addTask(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const title = draft.trim()
    if (!title) return
    setTasks(current => [...current, { id: Date.now(), title, completed: false, category: selectedCategory }])
    setDraft('')
    setFilter('all')
    setAnnouncement(`${title} added to ${selectedCategory}.`)
  }

  function addCategory(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const category = newCategory.trim()
    if (!category || categories.some(item => item.toLowerCase() === category.toLowerCase())) return
    setCategories(current => [...current, category])
    setSelectedCategory(category)
    setCategoryToEdit(category)
    setRenamedCategory(category)
    setNewCategory('')
    setAnnouncement(`${category} category added.`)
  }

  function renameCategory(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = renamedCategory.trim()
    if (!name || name === categoryToEdit || categories.some(item => item !== categoryToEdit && item.toLowerCase() === name.toLowerCase())) return
    setCategories(current => current.map(category => category === categoryToEdit ? name : category))
    setTasks(current => current.map(task => task.category === categoryToEdit ? { ...task, category: name } : task))
    if (selectedCategory === categoryToEdit) setSelectedCategory(name)
    setCategoryToEdit(name)
    setRenamedCategory(name)
    setAnnouncement(`${categoryToEdit} renamed to ${name}.`)
  }

  function removeCategory() {
    if (categoryToEdit === 'Today') return
    setCategories(current => current.filter(category => category !== categoryToEdit))
    setTasks(current => current.map(task => task.category === categoryToEdit ? { ...task, category: 'Today' } : task))
    if (selectedCategory === categoryToEdit) setSelectedCategory('Today')
    setCategoryToEdit('Today')
    setRenamedCategory('Today')
    setAnnouncement(`${categoryToEdit} deleted. Its tasks were moved to Today.`)
  }

  function toggleTask(id: number) {
    const task = tasks.find(item => item.id === id)
    if (!task) return
    setTasks(current => current.map(item => item.id === id ? { ...item, completed: !item.completed } : item))
    setAnnouncement(`${task.title} marked ${task.completed ? 'incomplete' : 'complete'}.`)
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl items-center px-5 py-10 sm:px-8">
      <p className="sr-only" role="status" aria-live="polite">{announcement}</p>
      <section className="w-full overflow-hidden rounded-[2rem] border border-white/80 bg-white/80 shadow-[0_25px_70px_-24px_rgba(76,29,149,.30)] backdrop-blur-xl">
        <div className="grid lg:grid-cols-[.8fr_1.2fr]">
          <aside className="relative overflow-hidden bg-[#4c1d95] px-7 py-9 text-white sm:px-10 lg:min-h-[580px]">
            <div className="absolute -right-16 -top-12 h-48 w-48 rounded-full bg-fuchsia-400/30 blur-2xl" />
            <div className="relative">
              <div className="mb-16 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-white/15"><ListChecks size={22} /></div>
                <span className="text-lg font-bold tracking-tight">violet. to do</span>
              </div>
              <p className="text-sm font-medium uppercase tracking-[.2em] text-violet-200">Your day, simply</p>
              <h1 className="mt-3 max-w-xs text-4xl font-bold leading-tight tracking-tight">Make space for what matters.</h1>
              <div className="mt-12 rounded-2xl border border-white/15 bg-white/10 p-5">
                <div className="flex items-center justify-between"><span className="text-sm text-violet-100">Daily progress</span><span className="font-bold">{tasks.length ? Math.round(((tasks.length - remaining) / tasks.length) * 100) : 0}%</span></div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-black/15" role="progressbar" aria-label="Daily progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={tasks.length ? Math.round(((tasks.length - remaining) / tasks.length) * 100) : 0}><div className="h-full rounded-full bg-emerald-300 transition-all" style={{ width: `${tasks.length ? ((tasks.length - remaining) / tasks.length) * 100 : 0}%` }} /></div>
                <p className="mt-3 text-sm text-violet-100">{remaining === 0 ? 'All clear — lovely work!' : `${remaining} task${remaining === 1 ? '' : 's'} left for today`}</p>
              </div>
            </div>
          </aside>

          <div className="px-6 py-8 sm:px-10 sm:py-10">
            <div className="flex items-start justify-between gap-4">
              <div><time dateTime="2026-08-09" className="text-sm font-semibold text-violet-700">SUNDAY, AUGUST 9</time><h2 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Today’s focus</h2></div>
              <div aria-hidden="true" className="grid h-11 w-11 place-items-center rounded-full bg-violet-100 text-violet-700"><CheckCircle2 size={22} /></div>
            </div>

            <form onSubmit={addTask} className="mt-8 flex gap-2">
              <div className="min-w-0 flex-1"><label className="sr-only" htmlFor="task-title">New task</label><input id="task-title" required value={draft} onChange={event => setDraft(event.target.value)} placeholder="What needs your attention?" className="w-full rounded-xl border border-violet-100 bg-violet-50/70 px-4 py-3 outline-none transition placeholder:text-violet-300 focus:border-violet-400 focus:ring-4 focus:ring-violet-100" /></div>
              <div className="relative max-w-28 shrink-0 sm:max-w-36"><label className="sr-only" htmlFor="task-category">Category</label><select id="task-category" value={selectedCategory} onChange={event => setSelectedCategory(event.target.value)} className="h-12 w-full appearance-none rounded-xl border border-violet-100 bg-white py-3 pl-3 pr-9 text-sm font-semibold text-violet-700 outline-none transition focus:border-violet-400 focus:ring-4 focus:ring-violet-100"><option value="" disabled>Category</option>{categories.map(category => <option key={category} value={category}>{category}</option>)}</select><ChevronDown aria-hidden="true" size={17} className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-violet-600" /></div>
              <button aria-label="Add task" className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-violet-600 text-white shadow-lg shadow-violet-300/60 transition hover:bg-violet-700 active:scale-95"><Plus aria-hidden="true" size={22} /></button>
            </form>

            <div className="mt-3">
              <button type="button" aria-expanded={showCategoryManager} aria-controls="category-manager" onClick={() => setShowCategoryManager(value => !value)} className="flex items-center gap-2 text-sm font-semibold text-violet-700 transition hover:text-violet-900"><Settings2 aria-hidden="true" size={16} />{showCategoryManager ? 'Close category manager' : 'Manage categories'}</button>
              {showCategoryManager && <section id="category-manager" aria-labelledby="category-manager-heading" className="mt-3 rounded-xl border border-violet-100 bg-violet-50/60 p-4">
                <h3 id="category-manager-heading" className="text-sm font-bold text-slate-700">Categories</h3>
                <form onSubmit={addCategory} className="mt-3 flex gap-2"><label className="sr-only" htmlFor="new-category">New category name</label><input id="new-category" required value={newCategory} onChange={event => setNewCategory(event.target.value)} placeholder="New category name" className="min-w-0 flex-1 rounded-lg border border-violet-100 bg-white px-3 py-2 text-sm outline-none focus:border-violet-400" /><button className="rounded-lg bg-violet-600 px-3 py-2 text-sm font-semibold text-white hover:bg-violet-700">Add</button></form>
                <form onSubmit={renameCategory} className="mt-3 flex flex-wrap gap-2"><label className="sr-only" htmlFor="category-to-edit">Category to edit</label><select id="category-to-edit" value={categoryToEdit} onChange={event => { setCategoryToEdit(event.target.value); setRenamedCategory(event.target.value) }} className="rounded-lg border border-violet-100 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-violet-400">{categories.map(category => <option key={category} value={category}>{category}</option>)}</select><label className="sr-only" htmlFor="renamed-category">New category name</label><input id="renamed-category" required value={renamedCategory} onChange={event => setRenamedCategory(event.target.value)} className="min-w-0 flex-1 rounded-lg border border-violet-100 bg-white px-3 py-2 text-sm outline-none focus:border-violet-400" /><button className="flex items-center gap-1 rounded-lg border border-violet-200 px-3 py-2 text-sm font-semibold text-violet-700 hover:bg-white"><Pencil aria-hidden="true" size={14} />Rename</button><button type="button" disabled={categoryToEdit === 'Today'} onClick={removeCategory} className="flex items-center gap-1 rounded-lg px-2 py-2 text-sm font-semibold text-rose-600 hover:bg-rose-50 disabled:cursor-not-allowed disabled:text-slate-400"><Trash2 aria-hidden="true" size={15} />Delete</button></form>
                <p className="mt-2 text-xs text-slate-400">Deleting a category moves its tasks to Today. Today is kept as the fallback category.</p>
              </section>}
            </div>

            <div className="mt-7 flex gap-2 border-b border-violet-100 pb-4">
              {([['all', 'All'], ['active', 'To do'], ['done', 'Completed']] as const).map(([value, label]) => <button key={value} aria-pressed={filter === value} onClick={() => setFilter(value)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${filter === value ? 'bg-violet-100 text-violet-700' : 'text-slate-500 hover:text-violet-700'}`}>{label}</button>)}
            </div>

            <ul aria-label={`${filter === 'all' ? 'All' : filter === 'active' ? 'To do' : 'Completed'} tasks`} className="mt-3 space-y-1">
              {visibleTasks.map(task => <li key={task.id} className="group flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-violet-50">
                <button role="checkbox" aria-checked={task.completed} aria-label={`${task.title}, ${task.completed ? 'complete' : 'not complete'}`} onClick={() => toggleTask(task.id)} className={`shrink-0 ${task.completed ? 'text-emerald-500' : 'text-violet-500 hover:text-violet-700'}`}>{task.completed ? <CheckCircle2 aria-hidden="true" size={23} /> : <Circle aria-hidden="true" size={23} />}</button>
                <div className="min-w-0 flex-1"><p className={`font-medium ${task.completed ? 'text-slate-500 line-through' : 'text-slate-700'}`}>{task.title}</p><p className="mt-0.5 text-xs font-medium text-violet-700">{task.category}</p></div>
                <button aria-label={`Delete ${task.title}`} onClick={() => { setTasks(current => current.filter(item => item.id !== task.id)); setAnnouncement(`${task.title} deleted.`) }} className="text-slate-400 opacity-0 transition hover:text-rose-600 group-hover:opacity-100 focus:opacity-100"><Trash2 aria-hidden="true" size={17} /></button>
              </li>)}
              {!visibleTasks.length && <li className="py-12 text-center text-sm text-slate-500"><Check aria-hidden="true" className="mx-auto mb-2 text-emerald-600" />Nothing here yet.</li>}
            </ul>
          </div>
        </div>
      </section>
    </main>
  )
}

export default App
