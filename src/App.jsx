import Header from "./components/Header"
import Hero from "./pages/Hero"

function App() {

  return (
    <>
      <h1 style= {{background : "maroon", border : "2px", color:"beige", textAlign:"center", borderRadius:"4px"}}>Niyaz</h1>

                                      
      <br/>

      <Header/>
      <main>
        <Hero/>
      </main>
    </>

  
  )
}

export default App
