import {
  TrendingUp,
  Users,
  Activity,
  Globe
} from "lucide-react";

import "./TrendAnalysis.css";

function TrendAnalysis() {

  // Illustrative data only, not verified statistics
  const yearlyData = [
    { year: "2020", value: 65 },
    { year: "2021", value: 72 },
    { year: "2022", value: 78 },
    { year: "2023", value: 85 },
    { year: "2024", value: 92 }
  ];

  const ageData = [
    { age: "Under 30", value: 12 },
    { age: "30–39", value: 25 },
    { age: "40–49", value: 45 },
    { age: "50–59", value: 70 },
    { age: "60+", value: 95 }
  ];

  const maxYearly = Math.max(
    ...yearlyData.map(item => item.value)
  );

  const maxAge = Math.max(
    ...ageData.map(item => item.value)
  );

  return (
    <div className="trend-page">

      {/* Header */}
      <section className="trend-header">
        <div>
          <span className="trend-eyebrow">
            <TrendingUp size={17} />
            HEALTH STATISTICS
          </span>

          <h1>Breast Cancer Trend Analysis</h1>

          <p>
            Explore illustrative population-level patterns
            across years and age groups.
          </p>
        </div>

        <div className="trend-header-icon">
          <Activity size={45} />
        </div>
      </section>

      {/* Notice */}
      <div className="trend-notice">
        <Globe size={20} />

        <p>
          These charts currently use illustrative demo data
          for interface development. They are not actual
          cancer statistics and should not be used for
          medical or research decisions.
        </p>
      </div>

      {/* Statistics cards */}
      <div className="trend-stats-grid">

        <div className="trend-stat-card">
          <div className="trend-stat-icon">
            <Users size={24} />
          </div>

          <h3>Population Statistics</h3>

          <p>
            Explore population-level data patterns.
          </p>
        </div>

        <div className="trend-stat-card">
          <div className="trend-stat-icon">
            <TrendingUp size={24} />
          </div>

          <h3>Yearly Trends</h3>

          <p>
            Visualize changes across years.
          </p>
        </div>

        <div className="trend-stat-card">
          <div className="trend-stat-icon">
            <Activity size={24} />
          </div>

          <h3>Age Groups</h3>

          <p>
            Compare illustrative age-group values.
          </p>
        </div>

      </div>

      {/* Yearly Chart */}
      <section className="trend-chart-card">

        <div className="trend-chart-heading">
          <div>
            <h2>Illustrative Yearly Trend</h2>

            <p>
              Demonstration values, 2020–2024
            </p>
          </div>
        </div>

        <div className="trend-bars">

          {yearlyData.map((item) => (
            <div className="trend-bar-column" key={item.year}>

              <span className="trend-bar-value">
                {item.value}
              </span>

              <div className="trend-bar-track">

                <div
                  className="trend-bar"
                  style={{
                    height: `${(item.value / maxYearly) * 100}%`
                  }}
                />

              </div>

              <span className="trend-bar-label">
                {item.year}
              </span>

            </div>
          ))}

        </div>

      </section>

      {/* Age Chart */}
      <section className="trend-chart-card">

        <div className="trend-chart-heading">
          <div>
            <h2>Illustrative Age Group Comparison</h2>

            <p>
              Demonstration values, not incidence rates
            </p>
          </div>
        </div>

        <div className="trend-age-chart">

          {ageData.map((item) => (
            <div className="trend-age-row" key={item.age}>

              <span className="trend-age-label">
                {item.age}
              </span>

              <div className="trend-age-track">

                <div
                  className="trend-age-bar"
                  style={{
                    width: `${(item.value / maxAge) * 100}%`
                  }}
                />

              </div>

              <span className="trend-age-value">
                {item.value}
              </span>

            </div>
          ))}

        </div>

      </section>

      {/* Insights */}
      <section className="trend-insights">

        <h2>Understanding the Charts</h2>

        <div className="trend-insight-grid">

          <div>
            <TrendingUp size={25} />

            <h3>Yearly comparison</h3>

            <p>
              Year-based charts can help visualize changes
              in disease statistics when actual,
              comparable data is available.
            </p>
          </div>

          <div>
            <Users size={25} />

            <h3>Age comparison</h3>

            <p>
              Age-group comparisons can help researchers
              study population patterns. They do not
              calculate an individual's cancer risk.
            </p>
          </div>

        </div>

      </section>

    </div>
  );
}

export default TrendAnalysis;