import React from 'react';
class Header extends React.Component {
    render() {
        return (
            <>
                <div style={{ textAlign: "center", padding: "20px", fontFamily: "Arial, sans-serif", backgroundColor: "#f0f4f8", borderRadius: "10px", maxWidth: "400px", margin: "20px auto", border: "2px solid #ccc" }}>
                    <h5>Departments</h5>
                    <h6>
                        <ul>
                            <li>CSE</li>
                            <li>ECE</li>
                            <li>EEE</li>
                            <li>CE</li>
                            <li>ME</li>
                            <li>CSD</li>
                            <li>CSO</li>
                        </ul>
                    </h6>
                </div>
            </>
        );
    }
}
export default Header;