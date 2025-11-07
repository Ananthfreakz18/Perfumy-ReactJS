import { useState } from 'react'
import Nav from './component/nav'
import Categories from './component/Categories'
import ImageSec from './component/ImageSec'
import Recommended from './component/Recommended'
import Topic from './component/Topic'
import MostPopular from './component/MostPopular'
import Footer from './component/Footer'

import './App.css'

function App() {

  return (
    <>
      <Nav/>
      <Categories/>
      <ImageSec/>
      <Recommended/>
      <Topic/>
      <MostPopular/>
      <Footer/>
    </>
  )
}

export default App
