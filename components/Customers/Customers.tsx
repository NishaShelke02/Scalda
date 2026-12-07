
import Image from "next/image";
import "./Customers.css";

const customers = [
  {
    name: "Customer One",
    logo: "/images/hero/Green.png",
  },
  {
    name: "Customer Two",
    logo: "/images/hero/HR.png",
  },
  {
    name: "Customer Three",
    logo: "/images/hero/Torchtar.jpg",
  },
  {
    name: "Customer Four",
    logo: "/images/hero/vaishali.png",
  },
  {
    name: "Customer Five",
    logo: "/images/hero/Dai.jpg",
  },
  {
    name: "Customer Six",
    logo: "/images/hero/Antolin.png",
  },
];

export default function OurCustomers() {
  return (
    <section className="customers-section">
      <div className="customers-container">

        <div className="customers-heading">
          <span className="customers-label">
            OUR PARTNERS
          </span>

          <h2>
            Trusted by <span>Industry Leaders</span>
          </h2>

          <p>
            Building strong business relationships through quality,
            reliability and innovative adhesive solutions.
          </p>
        </div>

        <div className="customers-grid">
          {customers.map((customer, index) => (
            <div className="customer-logo-card" key={customer.name}>
              <div className="customer-logo-image">
                <Image
                  src={customer.logo}
                  alt={`${customer.name} logo`}
                  width={220}
                  height={110}
                  className="customer-logo"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="customers-footer">
          <span className="customers-footer-line"></span>
          <p>
            Your Trusted Partner in Advanced Adhesive Solutions
          </p>
          <span className="customers-footer-line"></span>
        </div>

      </div>
    </section>
  );
}
