import { Link } from "gatsby"
import Layout from "../components/Layout";
import * as React from "react"
import Breadcrumb from "../components/Breadcrumb";
import Seo from "../components/seo";

const TermsAndConditions = ({ location }) => {
    return (
        <Layout>
            <div className="main-container">
                <div className="primary-container">
                <Breadcrumb location={location} />
                    <h1>Terms and Conditions - Lotto Results Today</h1>
                    <b>Read and understand the terms and conditions of Lotto Results Today. Learn about our policies regarding the use of information, user accounts, privacy, and more. Stay informed and responsible while using our services. <Link to="/contact-us/">Contact us</Link> for any questions or concerns.</b>

                    <h2>1. Acceptance of Terms</h2>
                    <p>By accessing and using Lotto Results Today, you agree to comply with and be bound by these terms and conditions. If you do not agree to these terms, please refrain from using our services.</p>

                    <h2>2. Use of Information</h2>
                    <p>All information provided on Lotto Results Today is for general informational purposes only. We do not guarantee the accuracy, completeness, or reliability of the information. Your use of the information is at your own risk.</p>

                    <h2>3. Privacy Policy</h2>
                    <p>Your use of Lotto Results Today is also governed by our Privacy Policy. Please review our <Link to="/privacy-policy/">Privacy Policy</Link> to understand how we collect, use, and disclose information.</p>

                    <b>Also Check: <Link to="/about-us/">The About Us Page</Link></b>.
                    <br></br>
                    <br></br>

                    <h2>4. Modification of Terms</h2>
                    <p>Lotto Results Today reserves the right to modify these terms and conditions at any time. Changes will be effective immediately upon posting to the website. It is your responsibility to review these terms regularly to stay informed of any updates.</p>

                    <h2>5. Termination of Services</h2>
                    <p>We reserve the right to terminate or suspend your access to Lotto Results Today for any reason, without prior notice.</p>

                    <h2>6. Contact Information</h2>
                    <p>If you have any questions or concerns about these terms and conditions, please <Link to="/contact-us/">Contact us</Link></p>

                    <b>Thank you for using Lotto Results Today responsibly and in accordance with these terms and conditions.</b>
                  
                </div>
            </div>
        </Layout>
    );
};

export const Head = () => (
    <Seo
        title="Terms and Conditions - Lotto Results Today"
        description="Terms and Conditions - Lotto Results Today"
        keywords="Terms and Conditions"
        canonical="https://www.lottoresultstoday.co.za/terms-and-conditions/"
    />
);

export default TermsAndConditions;