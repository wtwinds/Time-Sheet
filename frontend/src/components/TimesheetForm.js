import React, { useState } from "react";
import axios from "axios";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { Form, Button, Card, Row, Col, Alert, FormLabel } from "react-bootstrap";

export default function TimesheetForm() {
    const [date, setDate] = useState(new Date());
    const today = new Date().toDateString();

    const [form, setForm] = useState({
        title: "",
        firstName: "",
        middleName: "",
        lastName: "",
        phone: "",
        email: "",
        studentId: "",
        timeIn: "",
        timeOut: "",
    });

    const [message, setMessage] = useState("");
    const [variant, setVariant] = useState(""); // "success" or "danger"
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        setMessage(""); // clear previous alert
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (loading) return; // Prevent multiple submissions
        setLoading(true);
        setMessage("");

        try {
            const data = { ...form, date: today };
            await axios.post("http://localhost:5000/api/timesheet", data);

            setMessage("Timesheet submitted successfully! Email sent to admin.");
            setVariant("success");

            // Reset form
            setForm({
                title: "",
                firstName: "",
                middleName: "",
                lastName: "",
                phone: "",
                email: "",
                studentId: "",
                timeIn: "",
                timeOut: "",
            });
        } catch (err) {
            setMessage("Error submitting timesheet: " + (err.response?.data?.error || err.message));
            setVariant("danger");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container my-5">
            <Card className="p-4 border-1">
                <h3 className="text-center mb-4 fw-bold">Time Sheet</h3>

                {message && (
                    <Alert
                        variant={variant}
                        onClose={() => setMessage("")}
                        dismissible
                        className="text-center fw-semibold"
                    >
                        {message}
                    </Alert>
                )}

                <Form onSubmit={handleSubmit}>
                    <Row>
                        {/* Left column - Form Fields */}
                        <Col md={6} className="mb-4">
                            <h5 className="fw-bold mb-3">Name</h5>
                            <Row>
                                <Col md={4}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Title</Form.Label>
                                        <Form.Control
                                            name="title"
                                            placeholder="Mr./Ms."
                                            value={form.title}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={4}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>First Name</Form.Label>
                                        <Form.Control
                                            name="firstName"
                                            value={form.firstName}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={4}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Middle Name</Form.Label>
                                        <Form.Control
                                            name="middleName"
                                            value={form.middleName}
                                            onChange={handleChange}
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <Form.Group className="mb-4">
                                <Form.Label>Last Name</Form.Label>
                                <Form.Control
                                    name="lastName"
                                    value={form.lastName}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <h5 className="fw-bold mb-3">Contact Details</h5>
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Phone Number</Form.Label>
                                        <Form.Control
                                            name="phone"
                                            value={form.phone}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Email ID</Form.Label>
                                        <Form.Control
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <h5 className="fw-bold mb-3">Identification Number</h5>
                            <Form.Group className="mb-4">
                                <Form.Label>Student ID / Roll No</Form.Label>
                                <Form.Control
                                    name="studentId"
                                    value={form.studentId}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            {/**New Time field */}
                            <h5 className="fw-bold mb-3">Work Timing</h5>
                            <Row>
                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Time In</Form.Label>
                                        <Form.Control
                                            type="time"
                                            name="timeIn"
                                            value={form.timeIn}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                </Col>

                                <Col md={6}>
                                    <Form.Group className="mb-3">
                                        <Form.Label>Time Out</Form.Label>
                                        <Form.Control
                                            type="time"
                                            name="timeOut"
                                            value={form.timeOut}
                                            onChange={handleChange}
                                            required
                                        />
                                    </Form.Group>
                                </Col>
                            </Row>

                            <p className="text-muted fst-italic mt-3">All Fields are Mandatory</p>
                        </Col>

                        {/* Right column - Calendar */}
                        <Col md={6}
                            className="d-flex flex-column align-items-center justfy-content-center position-relative"
                            style={{
                                minHeight: '100%',
                            }}
                        >

                            <div
                                className="border rounded p-3 shadow-sm bg-light position-absolute"
                                style={{
                                    width: '100%',
                                    maxWidth: '420px',
                                    transform: 'translate(-50%, -50%) scale(1.25)',
                                    transformOrigin: 'center',
                                    top: '50%',
                                    left: '50%',
                                    padding: '12px',
                                    margin: '0 auto',
                                    boxSizing: 'border-box',
                                }}
                            >
                                <Calendar
                                    value={date}
                                    onChange={setDate}
                                    tileDisabled={({ date }) => date.toDateString() !== today}
                                />
                            </div>


                            <Button
                                variant="primary"
                                type="submit"
                                disabled={loading}
                                className="w-100 mt-auto"
                                style={{
                                    maxWidth: '150px',
                                    alignSelf: 'flex-end',
                                    marginTop: '20px',
                                    marginBottom: "10px",

                                }}
                            >
                                {loading ? "Submitting..." : "Send Time Sheet"}
                            </Button>

                        </Col>
                    </Row>
                </Form>
            </Card>
        </div>
    );
}


// import React, { useState } from "react";
// import axios from "axios";
// import Calendar from "react-calendar";
// import "react-calendar/dist/Calendar.css";
// import { Form, Button, Card, Row, Col, Alert } from "react-bootstrap";

// export default function TimesheetForm() {
//     const [date, setDate] = useState(new Date());
//     const today = new Date().toDateString();

//     const [form, setForm] = useState({
//         title: "",
//         firstName: "",
//         middleName: "",
//         lastName: "",
//         phone: "",
//         email: "",
//         studentId: "",
//     });

//     const [message, setMessage] = useState("");
//     const [variant, setVariant] = useState("");
//     const [loading, setLoading] = useState(false);

//     const handleChange = (e) => {
//         setForm({ ...form, [e.target.name]: e.target.value });
//         setMessage("");
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         if (loading) return;
//         setLoading(true);
//         setMessage("");

//         try {
//             const data = { ...form, date: today };
//             await axios.post("http://localhost:5000/api/timesheet", data);

//             setMessage("Timesheet submitted successfully! Email sent to admin.");
//             setVariant("success");
//             setForm({
//                 title: "",
//                 firstName: "",
//                 middleName: "",
//                 lastName: "",
//                 phone: "",
//                 email: "",
//                 studentId: "",
//             });
//         } catch (err) {
//             setMessage("Error submitting timesheet: " + (err.response?.data?.error || err.message));
//             setVariant("danger");
//         } finally {
//             setLoading(false);
//         }
//     };

//     return (
//         <div className="container my-5">
//             <Card className="p-4 border-1 shadow-sm rounded-4">
//                 <h3 className="text-center mb-4 fw-bold">Time Sheet</h3>

//                 {message && (
//                     <Alert
//                         variant={variant}
//                         onClose={() => setMessage("")}
//                         dismissible
//                         className="text-center fw-semibold"
//                     >
//                         {message}
//                     </Alert>
//                 )}

//                 <Form onSubmit={handleSubmit}>
//                     <Row className="align-items-start">
//                         {/* Left column - Form Fields */}
//                         <Col md={6} sm={12}>
//                             <h5 className="fw-bold mb-3">Name</h5>
//                             <Row>
//                                 <Col md={4}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>Title</Form.Label>
//                                         <Form.Control
//                                             name="title"
//                                             placeholder="Mr./Ms."
//                                             value={form.title}
//                                             onChange={handleChange}
//                                             required
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                                 <Col md={4}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>First Name</Form.Label>
//                                         <Form.Control
//                                             name="firstName"
//                                             value={form.firstName}
//                                             onChange={handleChange}
//                                             required
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                                 <Col md={4}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>Middle Name</Form.Label>
//                                         <Form.Control
//                                             name="middleName"
//                                             value={form.middleName}
//                                             onChange={handleChange}
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                             </Row>

//                             <Form.Group className="mb-4">
//                                 <Form.Label>Last Name</Form.Label>
//                                 <Form.Control
//                                     name="lastName"
//                                     value={form.lastName}
//                                     onChange={handleChange}
//                                     required
//                                 />
//                             </Form.Group>

//                             <h5 className="fw-bold mb-3">Contact Details</h5>
//                             <Row>
//                                 <Col md={6}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>Phone Number</Form.Label>
//                                         <Form.Control
//                                             name="phone"
//                                             value={form.phone}
//                                             onChange={handleChange}
//                                             required
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                                 <Col md={6}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>Email ID</Form.Label>
//                                         <Form.Control
//                                             type="email"
//                                             name="email"
//                                             value={form.email}
//                                             onChange={handleChange}
//                                             required
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                             </Row>

//                             <h5 className="fw-bold mb-3">Identification Number</h5>
//                             <Form.Group className="mb-4">
//                                 <Form.Label>Student ID / Roll No</Form.Label>
//                                 <Form.Control
//                                     name="studentId"
//                                     value={form.studentId}
//                                     onChange={handleChange}
//                                     required
//                                 />
//                             </Form.Group>

//                             <p className="text-muted fst-italic mt-3">All Fields are Mandatory</p>
//                         </Col>

//                         {/* Right column - Calendar */}
//                         <Col md={6} sm={12} className="text-center mt-4 mt-md-0">
//                             <div
//                                 className="border rounded-4 p-3 shadow-sm bg-light mb-4 mx-auto"
//                                 style={{
//                                     width: "100%",           // make it fill the column
//                                     maxWidth: "450px",       // controlled width
//                                     padding: "20px",
//                                     backgroundColor: "#f8f9fa",
//                                 }}
//                             >
//                                 <Calendar
//                                     value={date}
//                                     onChange={setDate}
//                                     className="w-100"        // ensure full width
//                                 />
//                             </div>

//                             <Button
//                                 variant="primary"
//                                 type="submit"
//                                 disabled={loading}
//                                 className="d-block mx-auto px-4 py-2 fw-semibold"
//                             >
//                                 {loading ? "Submitting..." : "Send Time Sheet"}
//                             </Button>
//                         </Col>
//                     </Row>
//                 </Form>
//             </Card>
//         </div>
//     );
// }


// import React, { useState } from "react";
// import axios from "axios";
// import Calendar from "react-calendar";
// import "react-calendar/dist/Calendar.css";
// import { Form, Button, Card, Row, Col, Alert } from "react-bootstrap";

// export default function TimesheetForm() {
//     const [date, setDate] = useState(new Date());
//     const today = new Date().toDateString();

//     const [message, setMessage] = useState("");
//     const [variant, setVariant] = useState("Success");

//     const [form, setForm] = useState({
//         title: "",
//         firstName: "",
//         middleName: "",
//         lastName: "",
//         phone: "",
//         email: "",
//         studentId: "",
//     });

//     const handleChange = (e) => {
//         setForm({ ...form, [e.target.name]: e.target.value });
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         try {
//             const data = { ...form, date: today };
//             await axios.post("http://localhost:5000/api/timesheet", data);
//             alert("Timesheet submitted successfully");
//         } catch (err) {
//             alert("Error submitting timesheet: " + err.message);
//         }
//     };

//     return (
//         <div className="container my-5">
//             <Card className=" p-4 border-1">
//                 <h3 className="text-center mb-4 fw-bold">Time Sheet</h3>

//                 {message && (
//                     <Alert
//                         variant={variant}
//                         onClose={() => setMessage(" ")}
//                         dismissible
//                         className="text-center fw-semibold"
//                     >
//                         {message}
//                     </Alert>
//                 )}
//                 <Form onSubmit={handleSubmit}>
//                     <Row>
//                         {/* Left column - Form Fields */}
//                         <Col md={6}>
//                             {/* Name Section */}
//                             <h5 className="fw-bold mb-3">Name</h5>
//                             <Row>
//                                 <Col md={4}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>Title</Form.Label>
//                                         <Form.Control
//                                             name="title"
//                                             placeholder="Mr./Ms."
//                                             onChange={handleChange}
//                                             required
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                                 <Col md={4}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>First Name</Form.Label>
//                                         <Form.Control
//                                             name="firstName"
//                                             onChange={handleChange}
//                                             required
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                                 <Col md={4}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>Middle Name</Form.Label>
//                                         <Form.Control
//                                             name="middleName"
//                                             onChange={handleChange}
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                             </Row>
//                             <Row>
//                                 <Col md={12}>
//                                     <Form.Group className="mb-4">
//                                         <Form.Label>Last Name</Form.Label>
//                                         <Form.Control
//                                             name="lastName"
//                                             onChange={handleChange}
//                                             required
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                             </Row>

//                             {/* Contact Details */}
//                             <h5 className="fw-bold mb-3">Contact Details</h5>
//                             <Row>
//                                 <Col md={6}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>Phone Number</Form.Label>
//                                         <Form.Control
//                                             name="phone"
//                                             onChange={handleChange}
//                                             required
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                                 <Col md={6}>
//                                     <Form.Group className="mb-3">
//                                         <Form.Label>Email ID</Form.Label>
//                                         <Form.Control
//                                             type="email"
//                                             name="email"
//                                             onChange={handleChange}
//                                             required
//                                         />
//                                     </Form.Group>
//                                 </Col>
//                             </Row>

//                             {/* Identification Number */}
//                             <h5 className="fw-bold mb-3">Identification Number</h5>
//                             <Form.Group className="mb-4">
//                                 <Form.Label>Student ID / Roll No</Form.Label>
//                                 <Form.Control
//                                     name="studentId"
//                                     onChange={handleChange}
//                                     required
//                                 />
//                             </Form.Group>

//                             <p className="text-muted fst-italic mt-3">
//                                 All Fields are Mandatory
//                             </p>
//                         </Col>

//                         {/* RIGHT COLUMN: Calendar */}
//                         <Col md={6} className="text-center">
//                             <div className="border rounded p-3 shadow-sm bg-light">
//                                 <Calendar
//                                     value={date}
//                                     onChange={setDate}
//                                     tileDisabled={({ date }) => date.toDateString() !== today}
//                                 />
//                                 {/*<p className="text-muted mt-2 small">
//                                     He/She will be able to enter attendance only for current day;
//                                     other days will be greyed out.
//                                 </p>*/}
//                             </div>

//                             <Button variant="primary" type="submit" className="mt-4">
//                                 Send Time Sheet
//                             </Button>
//                         </Col>
//                     </Row>
//                 </Form>
//             </Card>
//         </div>
//     );
// }

