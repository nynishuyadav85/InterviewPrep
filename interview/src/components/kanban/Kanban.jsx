import { useState } from "react"

const Kanban = () => {
    const columns = ["To-do", "In-progress", "Completed"]
    const [input, setInput] = useState("")
    const [tasks, setTasks] = useState([])
    const [editingId, setEditingId] = useState(null)
    const [editingTask, setEditingTask] = useState("")



    function addTaskHandler() {
        const title = input.trim()
        if (!title) return

        const newTask = {
            id: crypto.randomUUID(),
            title,
            status: "To-do"
        }
        setTasks((prev) => [...prev, newTask])
        setInput("")
    }

    const deleteTask = (id) => {
        setTasks((prev) => prev.filter((task) => task.id !== id))
    }

    const moveTask = (id, direction) => {
        setTasks((prev) => prev.map((task) => {
            if (task.id !== id) return task;


            const currentIndex = columns.indexOf(task.status);
            const newIndex = direction === 'right' ? currentIndex + 1 : currentIndex - 1;
            if (newIndex < 0 || newIndex >= columns.length) {
                return task
            }
            return {
                ...task,
                status: columns[newIndex]
            }
        }))
    }

    const saveTitle = (id) => {
        setTasks((prev) => prev.map((task) => task.id === id ? { ...task, title: editingTask.trim() } : task))

        setEditingId(null);
        setEditingTask("")
    }

    return (
        <div>
            <div>
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} />
                <button onClick={addTaskHandler}>Add Task</button>
            </div>

            <div style={{ display: "flex", gap: "50px" }}>
                {columns.map((col) => (
                    <div key={col}>
                        <h4>
                            {col}
                        </h4>

                        {tasks.filter((task) => task.status === col).map((task) => (
                            <div style={{ display: "flex" }} key={task.id}>
                                {editingId === task.id ? (
                                    <input autoFocus value={editingTask} onChange={(e) => setEditingTask(e.target.value)} onKeyDown={e => { if (e.key === "Enter") { saveTitle(task.id) } }} />
                                ) : <p>{task.title}</p>}
                                <button onClick={() => deleteTask(task.id)}>Delete</button>
                                {col !== 'Completed' && <button onClick={() => moveTask(task.id, 'right')}>Right</button>}
                                {col !== 'To-do' && <button onClick={() => moveTask(task.id, 'left')}>left</button>}
                            </div>
                        ))}

                    </div>
                ))}
            </div>
        </div>
    )
}

export default Kanban