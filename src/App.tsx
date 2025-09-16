// App.tsx
import './App.css'
//import CounterInc from './component/CounterInc'
//import CounterDec from './component/CounterDec'
//import CounterScore from './component/CounterScore'
//import { ShowTodoList } from './component/todoCompoment/showTodoList'
//import { TodoForm } from './component/todoCompoment/todoForm'
import { CourseForm } from './courseCompoment/CourseForm'
import { CourseList } from './courseCompoment/CourseList'

function App() {
  return (
    <>
      <div>
        <CourseForm />
        <CourseList />
        {/*TodoForm />
        <ShowTodoList />

        {/*CounterScore />
        <CounterInc />
        <CounterInc />
        <CounterDec /> */}
      </div>

    </>
  )
}

export default App
