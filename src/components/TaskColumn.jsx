import DropArea from "./DropArea"
import "./task_column.css"
import TaskCard from "./TaskCard"
import React from "react"
const TaskColumn = ({tasks, status, setActiveCard, onDrop}) => {

  return (
    <div className="task-container">
        <div className="task-header">
            {status}
        </div>
        <div className="task-content">
            <div className="task-card-container">
              <DropArea onDrop={()=>{
                onDrop(status,0);
              }}/>
               {
                tasks.length == 0 ? "No Tasks" : tasks.map((task, index) => {
                  if (task.status !== status) return;
                  return (
                    <React.Fragment key={index}>
                        <TaskCard
                        title={task.title}
                        status={task.status}
                        index={index}
                        setActiveCard={setActiveCard}
                        />
                        <DropArea onDrop={()=>{
                          onDrop(status,index+1)
                        }}/>
                    </React.Fragment>
                  )
                })
               }
            </div>
        </div>
    </div>
  )
}

export default TaskColumn