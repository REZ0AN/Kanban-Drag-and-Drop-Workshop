import './task_card.css'
const TaskCard = ({title, status, index, setActiveCard}) => {
  return (
    <div className='card-container' 
      draggable
      onDragStart={()=> setActiveCard(index)}
      onDragEnd={() => setActiveCard(null)}
    >
      <div className='card-header'>
        <span className='card-title'>{title}</span>
        <span className='card-id'>{index+1}</span>
      </div>
      <div className='card-content'>
        {status}
      </div>
    </div>
  )
}

export default TaskCard