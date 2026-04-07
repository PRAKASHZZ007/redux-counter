
import './App.css'
import { increment,decrement,reset } from '../slice'
import { useSelector,useDispatch } from 'react-redux'

function App() {

  const count = useSelector((state)=>state.count.value)
  const dispatch = useDispatch()

  return (
    <div>
      <h1>REDUX</h1>
      <h2>COUNT:{count}</h2>
      <button onClick={()=>{dispatch(increment())}}>+</button>
      <button onClick={()=>{dispatch(decrement())}}>-</button>
      <button onClick={()=>{dispatch(reset())}}>Reset</button>
    </div>
  )
}

export default App
