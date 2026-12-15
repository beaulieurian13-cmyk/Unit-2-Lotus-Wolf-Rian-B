import { useState } from "react";
import ListApplications from "./assets/admin/pages/ListApplications.jsx";
import Review from "./assets/admin/pages/Review.jsx";
import Dashboard from "./assets/admin/pages/Dashboard.jsx";
import AdminHome from "./assets/admin/pages/AdminHome.jsx";
import NotFound from "./assets/public-pages/NotFound.jsx";
import Header from "./assets/component/layout/Header-c.jsx";
import Footer from "./assets/component/layout/Footer-c.jsx";
import HomePage from "./assets/public-pages/Home.jsx";
import AboutPage from "./assets/public-pages/About.jsx";
import ApplicationHome from "./assets/public-pages/ApplicationHome.jsx";
import Login from "./assets/public-pages/Login.jsx";
import { Routes, Route } from "react-router";
import "./index.css";
import ThankYou from "./assets/component/application/pages/ThankYou.jsx";

function App() {
  const [question, setQuestion] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState("");

  const handleQuestionChange = (event) => {
    setCurrentQuestion(event.target.value);
  };

  const handleAddQuestion = () => {
    if (currentQuestion.trim() === "") return;
    setQuestion([...question, { id: Date.now(), text: currentQuestion }]);
    setCurrentQuestion("");
  };

  const handleDeleteQuestion = (id) => {
    setQuestion(question.filter((question) => question.id !== id));
  };

  return (
    <>
      <Header />
      <main className="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/about"
            element={
              <AboutPage
                question={question}
                currentQuestion={currentQuestion}
                handleQuestionChange={handleQuestionChange}
                handleAddQuestion={handleAddQuestion}
                handleDeleteQuestion={handleDeleteQuestion}
              />
            }
          />
          <Route path="/application" element={<ApplicationHome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<AdminHome />}>
            <Route index element={<Dashboard />} />
            <Route path="applications" element={<ListApplications />} />
            <Route path="applications/:id" element={<Review />} />
          </Route>

          <Route path="/application/thank-you" element={<ThankYou />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;
