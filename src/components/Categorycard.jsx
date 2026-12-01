function Categorycard({ category, onSelectCategory, selectedCategory }) {
    return (
        <div 
            className={`category-card ${selectedCategory === category.name ? "active" : ""}`}
            onClick={ () => {
                console.log("Category clicked:",  category.name);
                onSelectCategory(category.name);
            
            }}
        >
            
            <span>{category.icon}</span>
            <p>{category.name}</p>
        </div>
    )
}

export default Categorycard;