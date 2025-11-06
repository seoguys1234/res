import { Link } from "gatsby"
import Layout from "../components/Layout";
import * as React from "react"
import Breadcrumb from "../components/Breadcrumb";
import Seo from "../components/seo";



const PrivacyPolicy = ({ location }) => {

    return (
        <Layout>
            <div className="main-container">
                <div className="primary-container">
                <Breadcrumb location={location} />
                    <h1>Privacy Policy - Lotto Results Today</h1>

                    <b>Welcome to Lotto Results Today, your trusted source for lottery information. This Privacy Policy outlines how we collect, use, and protect your personal information when you use our website.</b>

                    <h2>1. Information We Collect</h2>
                    <p>We collect personal information that you voluntarily provide to us, such as your name and email address, when you use our contact form to reach out to us. We do not have user accounts or a login page on our website. Additionally, we may collect non-personal information, such as your IP address and browser type, for analytics purposes.</p>
                    <b>Also Check: <Link to="/terms-and-conditions/">The Terms and Conditions for "Lotto Results Today"</Link></b>.
                    <br></br>
                    <br></br>

                    <h2>2. How We Use Your Information</h2>
                    <p>We use the information you provide through our contact form to respond to your inquiries, improve our services, and communicate with you. We do not use this information for account creation or personalization purposes. Additionally, we may use aggregated and anonymized data for analytical purposes.</p>


                    <h2>3. Cookies and Similar Technologies</h2>
                    <p>We use cookies and similar technologies to enhance your browsing experience. You can manage your cookie preferences through your browser settings.</p>

                    <h2>4. Third-Party Links</h2>
                    <p>Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of these sites. Please review the privacy policies of these third parties for more information.</p>

                    <h2>5. Security</h2>
                    <p>We take appropriate measures to protect your personal information from unauthorized access, disclosure, alteration, and destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.</p>
                    <b>Also Check: <Link to="/privacy-policy/">The terms and conditions for "Lotto Results Today"</Link></b>.
                    <br></br>
                    <br></br>

                    <h2>6. Changes to this Privacy Policy</h2>
                    <p>We reserve the right to update or modify this Privacy Policy at any time. Changes will be effective immediately upon posting on our website. We encourage you to review this page periodically for the latest information on our privacy practices.</p>

                    <h2>7. Contact Us</h2>
                    <p>If you have any questions or concerns regarding this Privacy Policy, please <Link to="/contact-us/">contact us.</Link></p>

                    <p>Thank you for trusting Lotto Results Today with your information. By using our services, you agree to the terms outlined in this Privacy Policy.</p>


                </div>
            </div>
        </Layout>
    );
};

export const Head = () => (
    <Seo
      title="Privacy Policy - Lotto Results Today"
      description="Learn how Lotto Results Today collects, uses, and protects your personal information. Our privacy policy ensures your data is secure and treated with confidentiality."
      keywords="Privacy Policy"
      canonical="https://www.lottoresultstoday.co.za/privacy-policy/"
    />
  );

export default PrivacyPolicy;