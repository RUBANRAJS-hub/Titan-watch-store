import React from 'react';

export default function About() {
  return (
    <div className="about-page">
      {/* Banner */}
      <section className="about-banner">
        <div className="container">
          <span className="banner-subtitle">Our Heritage</span>
          <h1 className="banner-title">Crafting Time Since 1984</h1>
          <div className="section-divider"></div>
        </div>
      </section>

      {/* Brand Story Section */}
      <section className="about-story-section">
        <div className="container grid-2">
          <div className="story-content">
            <h2>The Titan Story</h2>
            <p>
              Titan Company Limited, a joint venture between the Tata Group and the Tamil Nadu Industrial Development Corporation (TIDCO), commenced operations in 1984 under the name Titan Watches Limited. Since then, we have evolved to become the fifth largest integrated watch manufacturer in the world.
            </p>
            <p>
              By combining state-of-the-art technology with classic design artistry, Titan revolutionized the Indian watch industry. We introduced quartz technology to the Indian market, setting new benchmarks for design, styling, and accuracy. Over the decades, Titan has grown into a global household name synonymous with trust, elegance, and premium quality.
            </p>
          </div>
          <div className="story-image-placeholder">
            {/* Visual element representing watchmaking heritage */}
            <div className="heritage-card">
              <span className="heritage-year">40+</span>
              <span className="heritage-label">Years of Horological Innovation</span>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Quality Commitments */}
      <section className="about-values-section">
        <div className="container">
          <div className="section-header">
            <span className="section-subtitle">Core Pillars</span>
            <h2 className="section-title">Mission & Quality Commitment</h2>
            <div className="section-divider"></div>
          </div>

          <div className="values-grid">
            <div className="value-card">
              <h3>Our Corporate Mission</h3>
              <p>
                To create value for our customers by designing and manufacturing innovative timepieces that reflect standard design excellence, exceptional reliability, and unmatched craftsmanship.
              </p>
            </div>

            <div className="value-card">
              <h3>Commitment to Quality</h3>
              <p>
                Every Titan watch undergoes rigorous testing standards. From the durability of our sapphire crystal glass and titanium cases to the precision of our quartz calibers, we verify every millimeter before it meets your wrist.
              </p>
            </div>

            <div className="value-card">
              <h3>Design Innovation</h3>
              <p>
                Our design studio in Bengaluru is home to award-winning designers who continuously push boundaries, creating icons like the Titan Edge (the world's slimmest ceramic watch) and premium mechanical collections.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Satisfaction */}
      <section className="about-satisfaction-section">
        <div className="container">
          <div className="satisfaction-card">
            <h2>Customer Satisfaction Priority</h2>
            <p className="satisfaction-lead">
              At Titan, our relationship with our customers extends far beyond the point of purchase.
            </p>
            <div className="satisfaction-metrics">
              <div className="metric">
                <span className="metric-number">11M+</span>
                <span className="metric-text">Happy Customers Globally</span>
              </div>
              <div className="metric">
                <span className="metric-number">8,000+</span>
                <span className="metric-text">Retail Stores & Service Outlets</span>
              </div>
              <div className="metric">
                <span className="metric-number">100%</span>
                <span className="metric-text">Original Genuine Parts Warranty</span>
              </div>
            </div>
            <p className="satisfaction-footer-text">
              We stand behind our craftsmanship with a dedicated multi-channel customer service network, making sure that your timepiece receives the proper service and attention it deserves throughout its lifetime.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
