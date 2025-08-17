import { useState } from "react";
import "./App.css";

function App() {
  const [section, setSection] = useState("home");

  return (
    <div>
      {/* Header */}
      <div className="main">
        <h1>💼 MY PORTFOLIO</h1>
      </div>

      {/* Navigation buttons */}
      <div className="main1">
        <button onClick={() => setSection("home")}>🏠 Home</button>
        <button onClick={() => setSection("about")}>🙋‍♀️ About Me</button>
        <button onClick={() => setSection("education")}>🎓 Education</button>
        <button onClick={() => setSection("contact")}>📞 Contact</button>
      </div>

      {/* Home Section */}
      {section === "home" && (
        <div className="mainContent">
          <h2><marquee><b>Welcome to my portfolio! Please select a section above.</b></marquee></h2>
        </div>
      )}

      {/* About Me */}
      {section === "about" && (
        <div className="mainContent">
          <table>
            <tbody>
              <tr>
                <td><label>Name:</label></td>
                <td>Kaviya.B</td>
              </tr>
              <tr>
                <td><label>Age:</label></td>
                <td>19</td>
              </tr>
              <tr>
                <td><label>Gender:</label></td>
                <td>Female</td>
              </tr>
              <tr>
                <td><label>DOB:</label></td>
                <td>29/08/2005</td>
              </tr>
              <tr>
                <td><label>Summary:</label></td>
                <td>
                  🚀 Highly motivated 3rd-year IT student.<br />
                  🔧 Hands-on with Java, Python, HTML, CSS, JavaScript.<br />
                  🌟 Seeking internship opportunities.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Education */}
      {section === "education" && (
        <div className="mainContent">
          <table>
            <tbody>
              <tr>
                <td><label>12TH GRADE:</label></td>
                <td>88%</td>
              </tr>
              <tr>
                <td><label>10TH GRADE:</label></td>
                <td>89%</td>
              </tr>
              <tr>
                <td><label>CGPA:</label></td>
                <td>8.65</td>
              </tr>
              <tr>
                <td><label>SKILLS:</label></td>
                <td>
                  <ul>
                    <li>💻 HTML, CSS, JavaScript</li>
                    <li>🧠 Python, Java</li>
                    <li>🧩 Problem Solving, Teamwork</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Contact */}
      {section === "contact" && (
        <div className="mainContent">
          <table>
            <tbody>
              <tr>
                <td><label>Email:</label></td>
                <td>kaviyaex@gmail.com</td>
              </tr>
              <tr>
                <td><label>Phone No.:</label></td>
                <td>9876543210</td>
              </tr>
              <tr>
                <td><label>Location:</label></td>
                <td>Chennai, India</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
