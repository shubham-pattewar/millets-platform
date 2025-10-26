class User {
  constructor(id, email, password, role, name, phone, location, is_verified, created_at) {
    this.id = id;
    this.email = email;
    this.password = password;
    this.role = role;
    this.name = name;
    this.phone = phone;
    this.location = location;
    this.is_verified = is_verified;
    this.created_at = created_at;
  }

  toJSON() {
    return {
      id: this.id,
      email: this.email,
      role: this.role,
      name: this.name,
      phone: this.phone,
      location: this.location,
      is_verified: this.is_verified,
      created_at: this.created_at
    };
  }
}

module.exports = User;