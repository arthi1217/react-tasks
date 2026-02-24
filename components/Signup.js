import React, { Component } from "react";

class Signup extends Component {
  state = { name: "", email: "", password: "", message: "" };

  handleChange = (e) => {
    this.setState({ [e.target.name]: e.target.value });
  };

  handleSubmit = (e) => {
    e.preventDefault();
    const emailRegex = /^\S+@\S+\.\S+$/;

    if (!this.state.name) return this.setState({ message: "Name required" });
    if (!emailRegex.test(this.state.email))
      return this.setState({ message: "Invalid email" });
    if (this.state.password.length < 6)
      return this.setState({ message: "Password min 6 chars" });

    this.setState({ message: "Form Submitted ✅" });
  };

  render() {
    return (
      <div>
        <h2>Signup</h2>
        <form onSubmit={this.handleSubmit}>
          <input name="name" placeholder="Name" onChange={this.handleChange} />
          <br />
          <input name="email" placeholder="Email" onChange={this.handleChange} />
          <br />
          <input
            name="password"
            type="password"
            placeholder="Password"
            onChange={this.handleChange}
          />
          <br />
          <button>Submit</button>
        </form>
        <p>{this.state.message}</p>
      </div>
    );
  }
}

export default Signup;