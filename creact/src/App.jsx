import CourseCard from './Components/CourseCard/CourseCard'
import dummyDataBase from './data/data'
import Header from './Components/Header/Header'
import './App.css'
import { useState } from 'react'

function App() {

  const [count, setCount] = useState(0);
  const [isHidden, setVisibilityState] = useState(false);

  function mutateVisibility() {
    setVisibilityState(!isHidden);

  }

  return (
    <>
      <Header/>
      <section className='mainBody'>

        {/* <CourseCard>
          <p>this is from child:</p>
        </CourseCard>
        <CourseCard />
        <CourseCard />
        <CourseCard />
        <CourseCard />
        <CourseCard /> */}

        {dummyDataBase.map((course) => <CourseCard {...course}/>)}
      </section>

      {isHidden ? null : <p>the count is {count}</p>}
      
      <button type="button" onClick={() => setCount(count + 1)}>Incement</button>
      <button type="button" onClick={() => setCount(count === 0 ? 0 : count - 1)}>Decrement</button>
      <button type="button" onClick={mutateVisibility}> {isHidden ? <p>show count</p> : <p>Hide count</p>} </button>
    </>
  )
}

export default App
