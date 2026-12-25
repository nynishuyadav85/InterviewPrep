import { useState } from "react"
import "./styled.css"

const DragAndDrop = () => {
    const [showInput, setShowInput] = useState(false)
    const [newTask, setNewTask] = useState('')
    const [tasks, setTasks] = useState([])

    const openTaskInput = () => setShowInput(true)


    const saveTask = () => {
        const title = newTask.trim()

        if (title) {
            const task = {
                id: Date.now(),
                title,
                status: "todo"
            }

            setTasks((previousTasks) => [...previousTasks, task])
        }

        setNewTask("")
        setShowInput(false)
    }

    return (
        <div>
            <h2 style={{ textAlign: "center" }}>Drag & Drop</h2>
            <div className="board">
                {["todo", "in progress", "done"].map((col) => (
                    <div
                        key={col}
                        className="column"
                    >
                        <h4>
                            {col === "todo" ? "To Do" : col === "in progress" ? "In Progress" : "Done"}
                        </h4>
                        {col === "todo" && (
                            <div className="add-task-inline">
                                {tasks.map((task) => (
                                    <p>{task.title}</p>
                                ))}
                                {showInput ? (
                                    <input
                                        type="text"
                                        placeholder="Enter new task..."
                                        className="add-task-input-inline"
                                        autoFocus
                                        value={newTask}
                                        onChange={(e) => setNewTask(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter") {
                                                e.currentTarget.blur()
                                            }
                                        }}
                                        onBlur={saveTask}
                                    />
                                ) : (
                                    <button className="add-task-placeholder" type="button" onClick={openTaskInput}>
                                        + Add Task
                                    </button>
                                )}
                            </div>
                        )}



                    </div>
                ))}
            </div>
        </div>
    )
}

export default DragAndDrop