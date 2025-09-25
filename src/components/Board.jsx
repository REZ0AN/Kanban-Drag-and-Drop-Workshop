import "./board.css"
import initialTasks from '../data/tasks.js'
import TaskColumn from "./TaskColumn.jsx";
import { useState } from "react";

const Board = () => {
    // Use useState to manage tasks locally instead of static import
    const [tasks, setTasks] = useState(initialTasks);
    const [activeCard, setActiveCard] = useState(null);
    
    const status = new Set(tasks.map((task) => task.status));
    const states = [...status];
    
    const handleOnDrop = (status, position) => { 
        
        if(activeCard == null || activeCard == undefined) return;
        const taskToMove = tasks[activeCard];
        const updatedTasks = tasks.filter((task, index)=>  index != activeCard);
        updatedTasks.splice(position, 0 , {
            ...taskToMove,
            status:status,
        })
        setTasks(updatedTasks);

    }
    
    return (
        <div className="board-container">
            <h1 className="board-header">KanBan</h1>
            
            <div className="board-content">
                <div className="board-column-container">
                    {
                        states.length === 0 ? "No Status Found" : states.map((state, index) => {        
                            return (
                                <TaskColumn 
                                    key={index}
                                    tasks={tasks}
                                    status={state}
                                    setActiveCard={setActiveCard}
                                    onDrop={handleOnDrop}
                                />
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}

export default Board