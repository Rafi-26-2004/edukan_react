import Header from './components/Header'
import Footer from './components/Footer'
import Searchbar from './components/Searchbar'
import Categorylist from './components/Categorylist'
import Products from './components/Products'
import Cart from './components/Cart'
import { useState } from 'react'
import './App.css'

function App() {

    const [selectedCategory , setSelectedCategory] = useState("All")

    const [searchTerm, setSearchTerm] = useState("");

    console.log("Selected category:", selectedCategory);

    return (
        <>
            <Header />
            
            <main className="main-content pos-layout">
                <section className="pos-left-panel">
                    <Cart/>
                </section>

            <section className="pos-right-panel">

                    <Searchbar
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                    />

                    <Categorylist 
                        onSelectCategory={setSelectedCategory}
                        selectedCategory={selectedCategory}
                    />

                    <Products 
                        selectedCategory={selectedCategory}
                        searchTerm={searchTerm}
                    />
            </section>
</main>

            <Footer />
        </>
    )
}

export default App
