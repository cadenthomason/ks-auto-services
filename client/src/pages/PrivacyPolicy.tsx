import { siteConfig } from "@/config/site.config";

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen pt-32 pb-20 max-w-4xl mx-auto px-4">
      <h1 className="text-4xl font-display font-bold text-white mb-8">Privacy Policy</h1>
      
      <div className="prose prose-invert prose-lg max-w-none text-zinc-400">
        <p>Last updated: {new Date().toLocaleDateString()}</p>
        
        <h2>1. Information We Collect</h2>
        <p>
          At {siteConfig.name}, we collect personal information that you provide to us when booking an appointment, requesting a quote, or contacting us through our website. This may include your name, email address, phone number, and vehicle details.
        </p>

        <h2>2. How We Use Your Information</h2>
        <p>
          We use the information we collect to:
        </p>
        <ul>
          <li>Provide and manage our automotive repair services</li>
          <li>Communicate with you regarding appointments, estimates, and vehicle status</li>
          <li>Respond to your inquiries</li>
          <li>Improve our website and customer service</li>
        </ul>

        <h2>3. Information Sharing</h2>
        <p>
          We do not sell, trade, or rent your personal identification information to others. We may share generic aggregated demographic information not linked to any personal identification information regarding visitors and users with our business partners and trusted affiliates.
        </p>

        <h2>4. Data Security</h2>
        <p>
          We adopt appropriate data collection, storage, and processing practices and security measures to protect against unauthorized access, alteration, disclosure, or destruction of your personal information stored on our site.
        </p>

        <h2>5. Contacting Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us at:<br/>
          {siteConfig.name}<br/>
          {siteConfig.address.full}<br/>
          {siteConfig.phone}
        </p>
      </div>
    </div>
  );
}
