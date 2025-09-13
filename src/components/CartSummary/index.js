import {useState, useContext} from 'react'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => {
  const {cartList} = useContext(CartContext)

  const orderTotal = cartList.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  )
  const itemTotal = cartList.length

  const [selectedPaymentMethod, setPaymentMethod] = useState('')
  const [orderConfirmed, setOrderConfirm] = useState(false)

  const handleChange = event => {
    setPaymentMethod(event.target.value)
  }
  const handleConfirm = () => {
    setOrderConfirm(true)
  }

  return (
    <div className="order-total-cont">
      <div>
        <h1 className="order-total">
          Order Total:<span className="amount"> Rs {orderTotal}/-</span>
        </h1>
        <p className="item-total">{itemTotal} items in cart</p>

        <Popup
          trigger={
            <button className="checkout-button" type="button">
              Checkout
            </button>
          }
          modal
          nested
          className="popup-content"
        >
          {close => (
            <div>
              {orderConfirmed ? (
                <div className="success-container">
                  <p className="confirm-message">
                    Your order has been placed successfully
                  </p>
                  <button
                    type="button"
                    className="confirm-button"
                    onClick={close}
                  >
                    Done
                  </button>
                </div>
              ) : (
                <div>
                  <h2>Payments Details</h2>
                  <p className="sub-head">Payment Method:</p>

                  <div className="payment-method-container">
                    <label>
                      <input
                        type="radio"
                        value="card"
                        onChange={handleChange}
                        disabled
                      />
                      Card
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="netBanking"
                        onChange={handleChange}
                        disabled
                      />
                      Net Banking
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="upi"
                        onChange={handleChange}
                        disabled
                      />
                      UPI
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="wallet"
                        onChange={handleChange}
                        disabled
                      />
                      Wallet
                    </label>
                    <label>
                      <input
                        type="radio"
                        value="cashOnDelivery"
                        checked={selectedPaymentMethod === 'cashOnDelivery'}
                        onChange={handleChange}
                      />
                      Cash on Delivery
                    </label>
                  </div>

                  <p className="sub-head">Order details:</p>
                  <p className="details">Items in cart: {itemTotal}</p>
                  <p className="details">Total Price: {orderTotal}/-</p>

                  <div className="popup-actions">
                    <button
                      type="button"
                      className="confirm-button"
                      onClick={handleConfirm}
                      disabled={selectedPaymentMethod !== 'cashOnDelivery'}
                    >
                      Confirm Order
                    </button>
                    <button
                      type="button"
                      className="cancel-button"
                      onClick={close}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </Popup>
      </div>
    </div>
  )
}

export default CartSummary
