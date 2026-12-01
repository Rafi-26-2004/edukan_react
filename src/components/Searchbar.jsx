

function Searchbar({ searchTerm, setSearchTerm }) {




    return (
    <div>
        <div className="search-container">
            <input
                type='text'
                placeholder="Search products or shops..."
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
            />

          
        </div>

       
    </div>
    )
}

export default Searchbar