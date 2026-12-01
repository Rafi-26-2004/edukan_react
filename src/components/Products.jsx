import Productcard from "./Productcard";
import { useState, useEffect } from "react";

function Products({ selectedCategory, searchTerm }) {

    console.log("Products recived:", selectedCategory);

    const [cartItems, setCartItems] = useState(() => {
        const savedCart = localStorage.getItem("edukhan-cart");

        return savedCart ? JSON.parse(savedCart) : [];
    });

       useEffect(() => {
            localStorage.setItem("edukhan-cart", JSON.stringify(cartItems));
        }, [cartItems]);

        



    const [customer, setCustomer] = useState({
        name:"",
        phone:"",
        address:""
    });

    const [formError, setFormError] = useState("");

    const [showCheckout, setShowCheckout] = useState(false);

    const [orderPlaced, setOrderPlaced] = useState(false);

    const [orderId, setOrderId] = useState("");

    const [orders, setOrders] = useState (() => {
        const savedOrders = localStorage.getItem("edukhan-orders");

        return savedOrders ? JSON.parse(savedOrders) : [];
    });

    useEffect(() => {
            localStorage.setItem("edukhan-orders", JSON.stringify(orders));
        },[orders]);

    const products = [
        { id: 1, name: "Tomatoes", price: 30,
            image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500",
            category:"Vegetables"
         },
        { id: 2, name: "Bananas", price: 40 ,
            image: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=500",
            category:"Fruits"
        },
        { id: 3, name: "Milk", price: 28 ,
            image: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=500",
            category:"Dairy"
        },
        { id: 4, name: "Basmati Rice", price: 120 ,
            image: "https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500",
            category:"Groceries"
        }
    ];

    function handleAddToCart(product) {
    setOrderPlaced(false);

    setCartItems((previousItems) => {
        const existingProduct = previousItems.find(
            (item) => item.id === product.id
        );

     

        if (existingProduct) {
            return previousItems.map((item) =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            );
        }

        return [
            ...previousItems,
            { ...product, quantity: 1 }
        ];
    });
}

    function handleRemoveFromCart(productId) {
        setOrderPlaced(false);


        setCartItems(
            cartItems.filter((item) => item.id !== productId)
        );

    }

    function handleUpdateQuantity(productId, change) {
        setOrderPlaced(false);


        setCartItems((previousItems) =>
            previousItems
                .map((item) =>
                    item.id === productId
                        ? { ...item, quantity: item.quantity + change}
                        :item 
                )
                .filter((item) => item.quantity > 0)
        );
    }

    function handleCustomerChange (event) {

        const {name, value} = event.target;

        if (name === "phone" && !/^\d*$/.test(value)) {
            return;
        }

        setCustomer((previousCustomer) => ({
            ...previousCustomer,
            [name]: value
        }));
    }

    function handlePlaceOrder(event) {
        event.preventDefault();

        setFormError("");


        if (cartItems.length === 0) {
            return;
        }

        if (customer.name.trim() === ""){
            setFormError("Please enter your name.");
            return;
        }

        if (customer.phone.length !== 10) {
            setFormError("Please enter a valid 10-digit phone number. ")
            return;
        }

        if (customer.address.trim() === "") {
            setFormError("Please enter your delivery address.");
            return;
        }
           
           
        

        const newOrder = {
            id: "EDU" + Date.now(),
            customer: {...customer },
            items: [...cartItems],
            total: cartTotal,
            date: new Date().toLocaleString()
        };
        setOrderId(newOrder.id);

        setOrders((previousOrders) => [
            ...previousOrders,
            newOrder
        ]);

        setOrderPlaced(true);
        setCartItems([]);
        setCustomer({
            name:"",
            phone:"",
            address:""
        });

        setShowCheckout(false);
    }

    const cartCount = cartItems.reduce(
        (total, item ) => total + item.quantity,0
    )

    const cartTotal = cartItems.reduce(
        (total, item) => total + item.price * item.quantity,0
    );

    const filteredProducts = products.filter((product) => 
        product.name.toLocaleLowerCase().includes(searchTerm.toLocaleLowerCase()) &&
        (selectedCategory === "All" || product.category === selectedCategory)
    );

    console.log("Filtered products:", filteredProducts);

    return (
        <div className="products-section">
            <h2>Our products</h2>

            {orderPlaced && (
               <div className="order-success">
                <h3>Order placed successfully! 🎉</h3>
                <p>Your Order ID: <strong>{orderId}</strong></p>
                <p>Thank you for shopping with Edukhan24!</p>
               </div>
            )}

        <div className="cart-count">
            🛒 Cart: {cartCount}    
        </div>

        <div className="cart-items">
            {cartItems.length === 0 ? (
                <p>Your cart is empty. Start shopping!</p>
                ) : (
                cartItems.map((item) => (
                    <div key={item.id}>
                        <span>{item.name}</span>

                        <div className="quantity-controls">
                            <button onClick={() => handleUpdateQuantity(item.id, -1)}>
                                 -
                            </button>

                            <span>{item.quantity}</span>

                                <button onClick={() => handleUpdateQuantity(item.id, 1)}>
                                    +
                                </button>
                    </div>

                            <span>₹{item.price * item.quantity}</span>

                                <button onClick={() => handleRemoveFromCart(item.id)}>
                                    Remove
                                </button>
        </div>
        ))
    )}
</div>

        <div className="cart-total">
            Total: ₹{cartTotal}
            
        </div>

        <div className="order-history">
            <h3>Order history</h3>

            {orders.length === 0 ? (
                <p>No previous orders yet.</p>
            ) : (
                orders.map((order) => (
                    <div key={order.id} className="order-card">
                        <h4>Order ID: {order.id}</h4>
                        <p>Customer: {order.customer.name}</p>
                        <p>Date: {order.date}</p>
                        <p>Total: ₹{order.total}</p>

                        {order.items.map((item) => (
                            <p key={item.id}>
                        {item.name} × {item.quantity}
                            </p>
                        ))}

                         {orders.length > 0 && (
                                <button onClick={() => setOrders([])}>
                                    Clear order history
                                </button>
                            )}

                    </div>
                ))
            )}
        </div>

        <button
            className="checkout-btn"  
            onClick={() => setShowCheckout (!showCheckout)}
            disabled={cartItems.length === 0}>
            {showCheckout ? "Close checkout" : "Proceed to checkout"}
        </button>

        {showCheckout && (
            <form className="checkout-form" onSubmit={handlePlaceOrder}>
                <h3> Customer details</h3>
                <input
                    type="text"
                    name="name"
                    placeholder="Enter your full name"
                    value={customer.name}
                    onChange={handleCustomerChange}
                    required/>

                <input
                    type="tel"
                    name="phone"
                    placeholder="Enter your number"
                    value={customer.phone}
                    onChange={handleCustomerChange}
                    pattern="[0-9]{10}"
                    maxLength={10}
                    required/>

                <textarea
                    name="address"
                    placeholder="Enter your delivery address"
                    value={customer.address}
                    onChange={handleCustomerChange}
                    required/>

                <button type="submit">
                    Place Order
                </button>
            </form  >
        )}

            <h3 className="search-heading">Find your products</h3>

            
        

            <div className="product-list">
                {filteredProducts.length === 0 ? (
                        <p>No products found. Try another search!</p>
                ) : (
                filteredProducts.map((product) => (
            <Productcard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
            />
        ))
    )}
</div>

        </div>
    )
}

export default Products;