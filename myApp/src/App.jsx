import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [dataToShow, setDataToShow] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const ItemsPerPage = 4;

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
  const selectedProducts = dataToShow.slice(startIndex, startIndex + ItemsPerPage);

  const nextPage = () => {
    if (startIndex + ItemsPerPage < dataToShow.length) {
      setCurrentPage(prev => prev + 1);
    }
  }

  const preBtn = () => {
    if (currentPage > 0) {
      setCurrentPage(prev => prev - 1);
    }
  }

  return (
    <div id='main'>
      <section>
        {selectedProducts.map((e) => (
          <div key={e.id} className="imgCard">
            <img src={e.thumbnail} width="100px" alt={e.title} />
          </div>
        ))}
      </section>

      <div>
        <button onClick={preBtn} disabled={currentPage === 0}>
          Previous
        </button>
        <button 
          onClick={nextPage} 
          disabled={startIndex + ItemsPerPage >= dataToShow.length}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App;