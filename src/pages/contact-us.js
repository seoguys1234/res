import { Link } from "gatsby"
import Layout from "../components/Layout";
import * as React from "react";
import Breadcrumb from "../components/Breadcrumb";
import Seo from "../components/seo";

const ContactUs = ({ location }) => {

    return (
        <Layout>
            <div className="main-container">
                <div className="primary-container">
                    <Breadcrumb location={location} />
                    <h1>Contact Us - Lotto Results Today</h1>
                    <p>Get in touch with <Link to="/">Lotto Results Today</Link> using our contact form. Share your questions, feedback, or concerns, and we'll respond promptly.</p>
                    <p>We look forward to hearing from you and will respond to your inquiries as soon as possible!</p>

                    <form name="contact" method="POST" data-netlify="true" className="mb-3">
                        {/* Hidden input for Netlify */}
                        <input type="hidden" name="form-name" value="contact" />

                        <div className="mb-3">
                            <input
                                type="text"
                                name="name"
                                id="name"
                                className="form-control"
                                placeholder="Enter your name"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <input
                                type="email"
                                name="email"
                                id="email"
                                className="form-control"
                                placeholder="Enter your email"
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <textarea
                                name="message"
                                id="message"
                                className="form-control"
                                rows="4"
                                placeholder="Enter your message"
                                required
                            ></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary">Send</button>
                    </form>

                </div>
            </div>
        </Layout>
    );
};

export const Head = () => (
    <Seo
      title="Contact Us - Lotto Results Today"
      description="Get in touch with Lotto Results Today using our contact form. Share your questions, feedback, or concerns, and we'll respond promptly."
      canonical="https://www.lottoresultstoday.co.za/contact-us/"
    />
  );

export default ContactUs;