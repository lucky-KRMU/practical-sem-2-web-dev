import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [dataToShow, setDataToShow] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const ItemsPerPage = 4;

  let currIndex = 0;

  useEffect(() => {

    const fetchData = async () => {
      let response = await fetch("https://dummyjson.com/products");
      let data = await response.json();
      setDataToShow(data.products);
      console.log(data);
    }

    fetchData();


  }, [])
  const startIndex = currentPage * ItemsPerPage;
  const selectedProducts = dataToShow.slice(startIndex, startIndex + ItemsPerPage)


  const nextPage = () => {
    if (startIndex + ItemsPerPage < dataToShow.length) {
      setCurrentPage(prev => prev + 1)
    }
  }
  const preBtn = () =>{
    if(index-ItemsPerPage>=0){
      setCurrentPage(currentPage - ItemsPerPage)
    }
  }
  return (
    <>
      <section>
        {
          selectedProducts.map((e, key) => {
            return (
              <>
                <div key={e.id} className="imgCard">
                  <img src={e.thumbnail} width="100px" />
                </div>
              </>
            );
          })
        }

      </section>

      <button>Previous</button>
      <button onClick={nextPage}>Next</button>

    </>
  )
}

export default App
