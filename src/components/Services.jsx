export default function Services() {
  const services = [
    {
      icon: "🛡️",
      title: "Penetration Testing",
      description: "Comprehensive security assessments to identify vulnerabilities before attackers do. Our expert team simulates real-world attacks to test your defenses."
    },
    {
      icon: "🔍",
      title: "Threat Detection & Response",
      description: "24/7 monitoring with advanced AI-powered threat detection. We identify and neutralize threats in real-time."
    },
    {
      icon: "☁️",
      title: "Cloud Security",
      description: "Secure your cloud infrastructure with automated compliance monitoring, threat detection, and incident response."
    },
    {
      icon: "🔐",
      title: "Identity & Access Management",
      description: "Enterprise-grade IAM solutions to manage user identities, enforce authentication policies, and prevent unauthorized access."
    },
    {
      icon: "📋",
      title: "Security Compliance",
      description: "Ensure compliance with SOC 2, ISO 27001, GDPR, HIPAA, and other regulatory frameworks."
    },
    {
      icon: "🔒",
      title: "Network Security",
      description: "Firewalls, intrusion detection systems, and network segmentation to protect your infrastructure."
    },
    {
      icon: "👨‍💻",
      title: "Security Awareness Training",
      description: "Employee training programs to prevent social engineering attacks and promote security best practices."
    },
    {
      icon: "💾",
      title: "Data Backup & Recovery",
      description: "Automated backup solutions and disaster recovery planning to ensure business continuity."
    }
  ];

  return (
    <section className="section">
      <h2>Our Security Services</h2>
      <p className="section-subtitle">
        Comprehensive cybersecurity solutions tailored to protect your business from evolving threats
      </p>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
