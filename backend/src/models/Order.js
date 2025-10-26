class Order {
  constructor(id, customer_id, product_id, farmer_id, quantity, total_amount, status, payment_status, payment_method, delivery_address, created_at) {
    this.id = id;
    this.customer_id = customer_id;
    this.product_id = product_id;
    this.farmer_id = farmer_id;
    this.quantity = quantity;
    this.total_amount = total_amount;
    this.status = status;
    this.payment_status = payment_status;
    this.payment_method = payment_method;
    this.delivery_address = delivery_address;
    this.created_at = created_at;
  }

  toJSON() {
    return {
      id: this.id,
      customer_id: this.customer_id,
      product_id: this.product_id,
      farmer_id: this.farmer_id,
      quantity: this.quantity,
      total_amount: parseFloat(this.total_amount),
      status: this.status,
      payment_status: this.payment_status,
      payment_method: this.payment_method,
      delivery_address: this.delivery_address,
      created_at: this.created_at
    };
  }
}

module.exports = Order;