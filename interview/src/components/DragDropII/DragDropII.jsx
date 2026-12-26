import { useState } from "react"

const DragDropII = () => {

    const columns = ["To-do", "In-Progress", "Done"]
    const [isAddingTask, setIsAddingTask] = useState(false)
    const [input, setInput] = useState("")
    const [tasks, setTasks] = useState([])
    const [draggedId, setDraggedId] = useState('')

    function addTaskHandler() {
        setIsAddingTask((prev) => !prev)
    }

    function addTask() {
        const task = {
            id: crypto.randomUUID(),
            title: input,
            status: "To-do"
        }
        setTasks((prev) => [...prev, task])
        setIsAddingTask((prev) => !prev)
        setInput("")
    }

    function startedDrag(id) {
        setDraggedId(id)
    }

    function dropColumn(col) {
        setTasks((prev) => prev.map((task) => task.id === draggedId ? { ...task, status: col } : task))
    }





    return (
        <div>
            <h1>Drag & Drop</h1>
            <div style={{ display: "flex", gap: "50px" }}>
                {columns.map((col) => (
                    <div
                        style={{
                            minHeight: "300px",
                            minWidth: "200px",
                            border: "1px solid gray",
                            padding: "10px"
                        }}
                        onDrop={() => dropColumn(col)}
                        onDragOver={(e) => e.preventDefault()}>
                        <h4>{col}</h4>
                        {
                            tasks.map((task) =>
                                task.status === col && (
                                    <p
                                        onDragStart={() => startedDrag(task.id)}
                                        key={task.id}
                                        draggable>
                                        {task.title}
                                    </p>
                                ))}
                        {!isAddingTask ? (col === "To-do" && <button onClick={addTaskHandler}>+Add Task</button>) : col === "To-do" && <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={e => {
                            if (e.key === "Enter") {
                                addTask();
                            }
                        }} />}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default DragDropII 