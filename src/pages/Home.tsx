function Home() {
  return (
    <div className="container py-5">

      <div className="p-5 mb-5 bg-light rounded text-center">
        <h1 className="text-danger mb-3">University Student Services Portal</h1>
        <p className="lead">
          Welcome to the official Student Services Portal. Here, students can access important university updates,
          announcements, scholarship opportunities, and essential resources for their academic journey.
        </p>
      </div>

      <h2 className="mb-3 text-danger">Scholarship Opportunities</h2>
      <div className="alert alert-info">
        Scholarship applications for the upcoming semester are now open. Apply before the deadline to secure your spot.
      </div>
      <ul>
        <li>Academic Excellence Scholarship</li>
        <li>Leadership Scholarship</li>
        <li>Athletic Scholarship</li>
        <li>Financial Assistance Program</li>
      </ul>

      <h2 className="mt-5 mb-3 text-danger">University Announcements</h2>
      <ul className="list-group list-group-flush">
        <li className="list-group-item">Enrollment for the new semester begins on August 15.</li>
        <li className="list-group-item">Student orientation will take place at the main auditorium.</li>
        <li className="list-group-item">Scholarship applications close on September 1.</li>
        <li className="list-group-item">Career fair scheduled next month for graduating students.</li>
      </ul>

      <h2 className="mt-5 mb-3 text-danger">Upcoming Events</h2>
      <ul className="list-group list-group-flush mb-3">
        <li className="list-group-item">August 20 – Freshmen Orientation</li>
        <li className="list-group-item">September 10 – Career Fair</li>
        <li className="list-group-item">October 5 – Opening of College Intramurals: Phase 1</li>
        <li className="list-group-item">November 15 – Academic Seminar on Innovation</li>
      </ul>

      <h2 className="mt-5 mb-3 text-danger">Important Deadlines</h2>
      <ul className="list-group list-group-flush mb-3">
        <li className="list-group-item">August 15 – Tuition Fee Payment</li>
        <li className="list-group-item">September 1 – Scholarship Application Deadline</li>
        <li className="list-group-item">October 30 – Midterm Grade Submission</li>
        <li className="list-group-item">December 10 – End of Semester Clearance</li>
      </ul>

      <h2 className="mt-5 mb-3 text-danger">Student Resources</h2>
      <ul className="list-group list-group-flush mb-3">
        <li className="list-group-item">Library – Access online journals and research materials</li>
        <li className="list-group-item">IT Helpdesk – Get technical support for your student accounts</li>
        <li className="list-group-item">Student Organizations – Join clubs to develop skills and leadership</li>
        <li className="list-group-item">Counseling Services – Academic and personal guidance</li>
      </ul>

      <h2 className="mt-5 mb-3 text-danger">Quick Stats</h2>
      <ul className="list-group list-group-flush mb-3">
        <li className="list-group-item">Over 15,000 active students</li>
        <li className="list-group-item">50+ student organizations and clubs</li>
        <li className="list-group-item">Top 10 in regional academic competitions</li>
        <li className="list-group-item">100+ faculty members and academic staff</li>
      </ul>

      <div className="mt-5 p-4 bg-light rounded text-center">
        <h2 className="text-danger mb-3">Need Assistance?</h2>
        <p>
          For inquiries regarding enrollment, scholarships, or academic records, visit the <strong>Contact</strong> page
          to reach the Student Services Office directly.
        </p>
      </div>

    </div>
  );
}

export default Home;
