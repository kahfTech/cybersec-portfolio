export default function Myworks() {
  const steps = [
    {
      number: "01",
      title: "Discover & Assess",
      description: "We conduct a comprehensive analysis of your current security posture, identifying vulnerabilities, assets, and potential threats."
    },
    {
      number: "02",
      title: "Threat Simulation",
      description: "Our ethical hackers simulate real-world attack scenarios to test your defenses and uncover hidden vulnerabilities."
    },
    {
      number: "03",
      title: "Strategize & Implement",
      description: "We develop a tailored security strategy and implement robust countermeasures to address identified weaknesses."
    },
    {
      number: "04",
      title: "Continuous Monitoring",
      description: "Our 24/7 Security Operations Center monitors your systems for emerging threats and suspicious activities."
    },
    {
      number: "05",
      title: "Optimize & Evolve",
      description: "We continuously refine your security posture based on threat intelligence and emerging cyber threats."
    }
  ];

  return (
    <section className="section dark">
      <h2>Our Security Methodology</h2>
      <p className="section-subtitle">
        A proven five-step approach to comprehensive cybersecurity
      </p>
      <div className="methodology-grid">
        {steps.map((step, index) => (
          <div key={index} className="methodology-card">
            <span className="step-number">{step.number}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
