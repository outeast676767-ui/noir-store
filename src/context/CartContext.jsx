import { createContext, useContext, useState, useEffect} from 'react';
const CartContext=createContext();
export function
CartProvider({children}) {
    const [cart, setCart]=useState(() =>
     {
        const savedCart = localStorage.getItem('noir-cart');
        return savedCart ? JSON.parse(savedCart):[];
     });
    const addToCart=(product) => {
        setCart((prevCart) => {
            const existingProduct=prevCart.find(
                (item)=> item.id===product.id
            );
            if (existingProduct) {
                return prevCart.map((item) =>
                item.id===product.id ? {...item, quantity:
                    (item.quantity || 1) + 1
                } : item);
            }
            return [...prevCart,
                {...product, quantity: 1}
            ];
        });
    }
    const updateQuantity=(id, change) => {console.log('UPDATE START');
    setCart((prevCart) => {
        console.log('PREVIOUS CART:', prevCart);
        const newCart=prevCart.map((item) => item.id===id ? {...item, quantity:
            (item.quantity || 1)+ change
        }: item); console.log('NEW CART:', newCart);
        return newCart.filter((item) => item.quantity>0);
    });
};
    useEffect(() => {localStorage.setItem('noir-cart', JSON.stringify(cart));}, [cart]);
    const removeFromCart = (id) => {
        setCart((prevCart) => prevCart.filter((item) => item.id !==id));
    };
    return (
        <CartContext.Provider value={{cart, setCart, addToCart, removeFromCart, updateQuantity}}>
            {children}
        </CartContext.Provider>
    );
}
export function useCart() {
    return useContext(CartContext);
}