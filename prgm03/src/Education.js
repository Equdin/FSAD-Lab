import React from "react";

class EdTable extends React.Component {
    render() {
        const education = [
            { id: 1, name: "MES", place: "Bengaluru", class: "10th" },
            { id: 2, name: "SJC", place: "Bengaluru", class: "UG" },
        ]

        const edudetails = education.map(educ =>
            <EdRow id={educ.id}
                name={educ.name}
                place={educ.place}
                stddeg={educ.class}
                key={educ.id}
            />);

        return (
            <table border="1">
                <thead>
                    <tr><th>Id</th><th>Name</th><th>Place</th><th>Education</th></tr>
                </thead>
                <tbody>
                    {edudetails}
                </tbody>
            </table>
        );
    }
}

class EdRow extends React.Component {
    render() {
        return (
            <tr>
                <td>{this.props.id}</td>
                <td>{this.props.name}</td>
                <td>{this.props.place}</td>
                <td>{this.props.stddeg}</td>
            </tr>
        );
    }
}

class Education extends React.Component {
    render() {
        return (
            <section>
                <EdTable />
            </section>
        );
    }
}

export default Education;
