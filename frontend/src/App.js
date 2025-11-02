import React from "react";
import Header from "./components/Header"
import Filters from './components/Filters'
import ProductCard from './components/ProductCard'
import Footer from './components/Footer'
import './App.css'
const App=()=>(
  <div className="main-container">
    <Header/>
    <div className="content-contianer">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>Lorem ipsum dolor sit amet consectetur.amet est possuere rhoncus<br/> sceierisquw.dolor integer scelerisque nibh amet mi ut elementum dolor.</p>
    </div>
    <div className="items-info-container">
      <div className="h-info">
        <h5>3425 ITEMS</h5>
        <h5> HIDE FILTER</h5>
      </div>
      <div>
        <select>
          <option>RECOMMENDED</option>
          <option>NEWEST FIRST</option>
          <option>POPULAR</option>
          <option>PRICE: HIGH TO LOW</option>
          <option>PRICE :LOW TO HIGH</option>
        </select>
      </div>
    </div>
    <div className="prcon">
    <Filters/>
    <ProductCard/>
    </div>
    <Footer/>
  </div>
   
)
export default App