import { Suspense } from 'react'
import './App.css'
import Countries from './Component/countries/countries'



const countypromise = fetch('https://openapi.programming-hero.com/api/all')
  .then(res => res.json())


function App() {

  return (
    <>
      <Suspense fallback = {<p>Nadir vai loading....</p>}>
        <Countries countypromise = {countypromise}></Countries>
      </Suspense>
    </>
  )
}

export default App
