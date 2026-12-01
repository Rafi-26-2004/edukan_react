import Categorycard from "./Categorycard"

function Categorylist ({ onSelectCategory, selectedCategory }) {

    const categories = [
         { id: 1, name: "Vegetables", icon: "🥦" },
        { id: 2, name: "Fruits", icon: "🍎" },
        { id: 3, name: "Dairy", icon: "🥛" },
        { id: 4, name: "Groceries", icon: "🍚" },
        { id: 5, name: "Snacks", icon: "🍿" }
      
    ]

    return (
        <div className="category-section">
            <h2>Shop by Category</h2>

            <div className="category-list">

               {categories.map((category) => (
                <Categorycard
                key={category.id}
                category={category}
                onSelectCategory={onSelectCategory}
                selectedCategory={selectedCategory}
                />
                ))}
                
            </div>
        </div>
    )
}

export default Categorylist;