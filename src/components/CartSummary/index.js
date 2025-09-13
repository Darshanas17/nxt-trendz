import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const orderTotal = cartList.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      )
      const itemTotal = cartList.length
      return (
        <div className="order-total-cont">
          <div>
            <h1 className="order-total">
              Order Total:<span className="amount"> Rs {orderTotal}/-</span>
            </h1>
            <p className="item-total">{itemTotal} items in cart</p>
            <button className="checkout-button" type="button">
              Checkout
            </button>
          </div>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
