import { Suspense } from "react"
import DaisyNav from "./components/DaisyNav/DaisyNav"
import Nav from "./components/Navbar/Nav"
import PricingOptions from "./components/PricingOptions/PricingOptions"
const pricingPromise = fetch('/public/PricingData/PricingData.json').then(res => res.json())

function App() {


  return (
    <>
      <header className="bg-base-300">
        <Nav></Nav>
       {/* <DaisyNav></DaisyNav> */}
      </header>
      <main className="px-5  lg:px-20">
        <Suspense>
          <PricingOptions pricingPromise={pricingPromise}></PricingOptions>
        </Suspense>
      </main>


    </>
  )
}

export default App
