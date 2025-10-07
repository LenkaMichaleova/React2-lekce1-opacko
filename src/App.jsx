import './App.css'
import { useState } from 'react'
import { Article } from './components/Article/Article.jsx'
import { Header } from './components/Header/Header.jsx'
import { Products } from './components/Products/Products.jsx'

const articles = [
  { id: 1, title: "Ztratil se pes", likes: 7 },
  { id: 2, title: "Našla se kočka", likes: 13 },
  { id: 3, title: "Pozor na velbloudy, bloudí po Praze!", likes: 42 },
  { id: 4, title: "Krádež v ZOO", likes: 23 }
]

function App() {
  const [isVisible, setIsVisible] = useState(false)

  function toggleVisibility() {
    setIsVisible(prev => !prev)
  }

  return (
    <>
      <Header />

      <button onClick={toggleVisibility}>{!isVisible ? "Zobraz produkty" : "Skrýt produkty"}</button>
      {isVisible && <Products />}
      <hr />

      {articles.map(article => (
        <Article 
          key={article.id} 
          title={article.title} 
          likes={article.likes} 
        />
      ))}
    </>
  )
}

export default App
