import { useEffect, useState } from "react"

export function Products() {
  const [products, setProducts] = useState([])
  
  useEffect( () => {
    console.log('Produkty se načetly')

    const getData = async () => {
      const response = await fetch('https://apps.kodim.cz/react-2/xxxmuck/products')
      const data = await response.json()
      setProducts(data)
    }
    
    getData()
  }, [] )

  return (
    <>
      <h2>Produkty</h2>
      <ul>
        {products.map(product => (
          <li key={product.id}>
            <h3>{product.name}</h3>
            <img src={product.image} alt={product.name} />
          </li>
        ))}
      </ul>
    </>
  )
}