import React from "react";

class RegistrationForm extends React.Component {
    state = { name: "", email: "", password: "", errors: {} };

    validate() {
        const errors = {};
        if (!this.state.name) {
            errors.name = "Name is required";
        } else if (!/^[A-Za-z ]{3,}$/.test(this.state.name)) {
            errors.name = "Name must be at least 3 letters, letters only";
        }

        if (!this.state.email) {
            errors.email = "Email is required";
        } else if (!/^\S+@\S+\.\S+$/.test(this.state.email)) {
            errors.email = "Email is invalid";
        }

        if (!this.state.password) {
            errors.password = "Password is required";
        } else if (!/^(?=.*[A-Za-z])(?=.*\d).{8,}$/.test(this.state.password)) {
            errors.password = "Password needs 8+ characters with a letter and a number";
        }

        this.setState({ errors });
        return Object.keys(errors).length === 0;
    }

    handleChange = (e) => {
        const { name, value } = e.target;
        this.setState({ [name]: value });
    };

    handleSubmit = (e) => {
        e.preventDefault();
        if (this.validate()) {
            alert("Form submitted!");
            this.setState({ name: "", email: "", password: "", errors: {} });
        }
    }

    render() {
        const { name, email, password, errors } = this.state;

        return (
            <div>
                <h1>Registration form for USER Input:</h1>
                <form onSubmit={this.handleSubmit}>
                    <input name="name" placeholder="Name" value={name} onChange={this.handleChange} />
                    <div>{errors.name}</div>
                    <input name="email" placeholder="Email" value={email} onChange={this.handleChange} />
                    <div>{errors.email}</div>
                    <input name="password" type="password" placeholder="Password" value={password} onChange={this.handleChange} />
                    <div>{errors.password}</div>
                    <button type="submit">Register</button>
                </form>
            </div>
        );
    }
}

export default RegistrationForm;
