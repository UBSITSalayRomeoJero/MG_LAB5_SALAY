function Contact() {
  return (
    <div className="container py-5">

      <h1 className="mb-4 text-danger text-center">Contact Student Services</h1>

      <p>
        Need help with enrollment, scholarships, academic records, or other student concerns?
        Reach out to the Student Services Office and we’ll assist you quickly as possible!
      </p>


      <form className="mt-4">

        <div className="input-group mb-3">
          <span className="input-group-text" id="name-addon">@</span>
          <input
            type="text"
            className="form-control"
            placeholder="Full Name"
            aria-label="Full Name"
            aria-describedby="name-addon"
          />
        </div>

        <div className="input-group mb-3">
          <input
            type="email"
            className="form-control"
            placeholder="Email Address"
            aria-label="Email"
            aria-describedby="email-addon"
          />
          <span className="input-group-text" id="email-addon">idnumber@s.ubaguio.edu</span>
        </div>

        <div className="input-group mb-3">
          <span className="input-group-text" id="id-addon">ID</span>
          <input
            type="text"
            className="form-control"
            placeholder="Student ID"
            aria-label="Student ID"
            aria-describedby="id-addon"
          />
        </div>

        <div className="input-group mb-3">
          <span className="input-group-text">Subject</span>
          <input
            type="text"
            className="form-control"
            placeholder="Reason for Inquiry (e.g., Enrollment, Scholarship)"
            aria-label="Subject"
          />
        </div>

        <div className="input-group mb-3">
          <span className="input-group-text">Message</span>
          <textarea
            className="form-control"
            rows={4}
            placeholder="Write your message here..."
            aria-label="Message"
          ></textarea>
        </div>

        <button type="submit" className="btn btn-danger w-100">Send Message</button>

      </form>

    </div>
  );
}
export default Contact;
