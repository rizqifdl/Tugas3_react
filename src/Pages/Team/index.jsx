import Footer from "../../components/shared/Footer";
import Header from "../../components/shared/Header";

export default function Team() {
  return (
    <>
      <Header />

      {/* Judul */}
      <div className="col-lg-6 col-md-8 mx-auto text-center py-2 mb-4">
        <h1 className="fw-bold">Our Creative Team</h1>
        <p className="lead text-body-secondary">
          Kenali orang-orang hebat di balik kurasi buku terbaik kami.
        </p>
      </div>
      {/* Team Members */}
      <div className="row text-center">
        {" "}
        <div className="col-lg-4">
          {" "}
          <img
            src="https://images.pexels.com/photos/17691608/pexels-photo-17691608.jpeg"
            className="rounded-circle shadow mb-3"
            width="140"
            height="140"
            alt="Team Member"
            style={{ objectFit: "cover" }}
          />
          <h2 className="fw-bold li">Jamal</h2>{" "}
          <p>Owner Fastbook, seorang frontend developer.</p>{" "}
        </div>{" "}
        <div className="col-lg-4">
          {" "}
          <img
            src="https://images.pexels.com/photos/17691608/pexels-photo-17691608.jpeg"
            className="rounded-circle shadow mb-3"
            width="140"
            height="140"
            alt="Team Member"
            style={{ objectFit: "cover" }}
          />
          <h2 className="fw-bold">Fitri</h2>{" "}
          <p>Tim penyeleksi buku best seller.</p>{" "}
        </div>{" "}
        <div className="col-lg-4">
          {" "}
          <img
            src="https://images.pexels.com/photos/17691608/pexels-photo-17691608.jpeg"
            className="rounded-circle shadow mb-3"
            width="140"
            height="140"
            alt="Team Member"
            style={{ objectFit: "cover" }}
          />
          <h2 className="fw-bold">Fuad</h2> <p>Customer service.</p>{" "}
        </div>{" "}
      </div>

      <Footer />
    </>
  );
} 