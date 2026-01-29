import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Nav from "./Nav";
import Login from "./Login";
import DashBorad from "./Dashboard";
import AddExpense from "./AddExpense";
import ExpenseList from "./ExpenseList";
import Signup from './Signup';

function App() {
  return (
    <>
      <BrowserRouter>
          <Routes>
              <Route path="/" element={<Nav />}>
                  <Route index="signup" element={<Signup/>}/>
                  <Route path="login" element={<Login />}/>
                  <Route path="register" element={<Signup/>}/>
                  <Route path="dashboard" element={<DashBorad/>}/>
                  <Route path="addExpense" element={<AddExpense/>}/>
                  <Route path="expenseList" element={<ExpenseList/>}/>
              </Route>
          </Routes> 
      </BrowserRouter>
    </>
  )
}

export default App