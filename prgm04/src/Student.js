import React from 'react';

const studlist = [
    { slno: 1, name: 'Stud1', usn: 'RVCE1' },
    { slno: 2, name: 'Stud2', usn: 'RVCE2' }
];

class StudentsTable extends React.Component {
    render() {
        return (
            <table border="1">
                <thead>
                    <tr><th>Sl No</th><th>Name</th><th>USN</th></tr>
                </thead>
                <tbody>
                    {this.props.list.map(s => (
                        <tr key={s.slno}><td>{s.slno}</td><td>{s.name}</td><td>{s.usn}</td></tr>
                    ))}
                </tbody>
            </table>
        );
    }
}

class StudentAdd extends React.Component {
    handleSubmit = (e) => {
        e.preventDefault();
        const form = e.target.elements;
        this.props.onAdd({ name: form.name.value, usn: form.usn.value });
        e.target.reset();
    };

    render() {
        return (
            <form onSubmit={this.handleSubmit}>
                <input name="name" placeholder="Name" />
                <input name="usn" placeholder="USN" />
                <button>Add</button>
            </form>
        );
    }
}

class StudentListTable extends React.Component {
    state = { list: [] };

    componentDidMount() {
        setTimeout(() => this.setState({ list: studlist }), 1000);
    }

    addStudent = (s) => {
        s.slno = this.state.list.length + 1;
        this.setState({ list: [...this.state.list, s] });
    };

    render() {
        return (
            <div>
                <h1>Student Registration Portal</h1>
                <StudentsTable list={this.state.list} />
                <hr />
                <StudentAdd onAdd={this.addStudent} />
            </div>
        );
    }
}

export default StudentListTable;
