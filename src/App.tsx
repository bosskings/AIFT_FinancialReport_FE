import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Content from './content/Content'
import './index.css'
import FinancialBlueprint from './pages/FinancialBlueprint'
import Onboarding from './pages/Onboarding'
import AuthProvider from './providers/AuthProvider'

const App = () => {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path='/onboarding' element={<Onboarding />} />
            <Route path='/financial-blueprint' element={<FinancialBlueprint />} />
            <Route
              path="*"
              element={
                <div className=" bg-[#F8FAFC]">
                  <div className="">
                    <div className="">
                      <Content />
                    </div>
                  </div>
                </div>
              }
            />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </>
  )
}

export default App
