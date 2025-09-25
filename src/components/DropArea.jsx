import { useState } from 'react'
import './drop_area.css'

const DropArea = ({onDrop}) => {
  const [showDropArea, setShowDropArea] = useState(false);
  return (
     <div 
        
        onDragEnter={()=> setShowDropArea(true)}
        onDragLeave={()=> setShowDropArea(false)}
        onDrop={()=> {
             onDrop();
             setShowDropArea(false);
        }}
        onDragOver={(e)=>{
            e.preventDefault();
        }}
        className={showDropArea? "drop-show" : "drop-hide"}
    >
        Drop Here
    </div>
  )
}

export default DropArea