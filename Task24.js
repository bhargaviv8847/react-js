// SignupForm.js
import React, { Component } from 'react';

class SignupForm extends Component {
    constructor(props) {
        super(props);
        this.state = {
            name: '',
            age: '',
            dob: '',
            contact: '',
            email: '',
            password: '',
            message: ''
        };
    }

    handleChange = (e) => {
        this.setState({ [e.target.name]: e.target.value });
    }

    handleSubmit = (e) => {
        e.preventDefault();
        this.setState({ message: 'Form is submitted' });
    }

    render() {
        return (
            <div>
                <form onSubmit={this.handleSubmit}>
                    <input type="text" name="name" placeholder="Name" onChange={this.handleChange} required />
                    <input type="number" name="age" placeholder="Age" onChange={this.handleChange} required />
                    <input type="date" name="dob" onChange={this.handleChange} required />
                    <input type="text" name="contact" placeholder="Contact" onChange={this.handleChange} required />
                    <input type="email" name="email" placeholder="Email" onChange={this.handleChange} required />
                    <input type="password" name="password" placeholder="Password" onChange={this.handleChange} required />
                    <button type="submit">Sign Up</button>
                </form>
                {this.state.message && <p>{this.state.message}</p>}
            </div>
        );
    }
}

export default SignupForm;
