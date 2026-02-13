import React from 'react';
function Courses(){
    return (
        <React.Fragment>
            <div className="Courses" style={{textAlign: "center", padding: "20px", fontFamily: "Arial, sans-serif", backgroundColor: "#f0f4f8", borderRadius: "10px", maxWidth: "400px", margin: "20px auto", border: "2px solid #ccc"}}>
                <h1>Courses Offered</h1>
                <ul>
                    <li>Computer Science and Engineering (CSE)</li>
                    <li>Electronics and Communication Engineering (ECE)</li>
                    <li>Electrical and Electronics Engineering (EEE)</li>
                    <li>Civil Engineering (CE)</li>
                    <li>Mechanical Engineering (ME)</li>
                    <li>Computer Science and Design (CSD)</li>
                    <li>Computer Science and Operations (CSO)</li>
                </ul>
            </div>
        </React.Fragment>
    );
}
export default Courses;