class Product {
  constructor(id, farmer_id, name, description, millet_type, price, quantity, unit, certification_docs, is_verified, images, rating, review_count, created_at) {
    this.id = id;
    this.farmer_id = farmer_id;
    this.name = name;
    this.description = description;
    this.millet_type = millet_type;
    this.price = price;
    this.quantity = quantity;
    this.unit = unit;
    this.certification_docs = certification_docs;
    this.is_verified = is_verified;
    this.images = images;
    this.rating = rating;
    this.review_count = review_count;
    this.created_at = created_at;
  }

  toJSON() {
    return {
      id: this.id,
      farmer_id: this.farmer_id,
      name: this.name,
      description: this.description,
      millet_type: this.millet_type,
      price: parseFloat(this.price),
      quantity: this.quantity,
      unit: this.unit,
      certification_docs: this.certification_docs,
      is_verified: Boolean(this.is_verified),
      images: this.images ? this.images.split(',') : [],
      rating: parseFloat(this.rating),
      review_count: this.review_count,
      created_at: this.created_at
    };
  }
}

module.exports = Product;