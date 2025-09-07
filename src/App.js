// src/App.js
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";

// Core Pages
import Splash from "./components/Splashscreen";
import Login from "./components/Login";
import Register from "./components/Register";
import Home from "./components/Home";

// ---------------- HTML ----------------
import HtmlPage from "./components/HtmlPage";
import IntroductionComp from "./pages/Introduction";
import Evolution from "./pages/Evolution";
import Elements from "./pages/Elements";
import Attributes from "./pages/Attributes";
import Forms from "./pages/Forms";
import Tables from "./pages/Tables";
import Media from "./pages/Media";
import Projects from "./pages/Projects";
import Mcq from "./pages/Mcq";
import HtmlInterviewQA from "./pages/InterviewQA";

// ---------------- CSS ----------------
import CssPage from "./components/CssPage";
import IntroductionPages2 from "./pages2/Introduction";
import SyntaxSelectors from "./pages2/SyntaxSelectors";
import ColorsBackground from "./pages2/ColorsBackground";
import BoxModel from "./pages2/BoxModel";
import TextsAndFonts from "./pages2/TextsAndFonts";
import Flexbox from "./pages2/Flexbox";
import GridLayout from "./pages2/GridLayout";
import PositionDisplay from "./pages2/PositionDisplay";
import AnimationsAndTransitions from "./pages2/AnimationsAndTransitions";
import ProjectsAndPractice from "./pages2/ProjectsAndPractice";

// ---------------- JavaScript ----------------
import JsPage from "./components/JsPage";
import Introduction from "./pages3/JsIntroduction";
import JsSyntaxAndVariables from "./pages3/SyntaxAndVariables";
import JsDataTypes from "./pages3/DataTypes";
import JsOperatorsExpressions from "./pages3/OperatorsExpressions";
import JsControlFlow from "./pages3/ControlFlow";
import JsFunctions from "./pages3/Functions";
import JsObjectsAndArrays from "./pages3/ObjectsAndArrays";
import JsProjects from "./pages3/JsProjects";
import JsMCQ from "./pages3/JsMcq";
import JsInterviewQA from "./pages3/JsInterviewQA";

// ---------------- Java ----------------
import CoreJavaCard from "./components/Java";
import JavaIntroduction from "./pages4/JavaIntroduction";
import DataTypes from "./pages4/DataTypes";
import Operators from "./pages4/Operators";
import MethodsFunctions from "./pages4/MethodsFunctions";
import ControlFlow from "./pages4/ControlFlow";
import OOPConcepts from "./pages4/OOPConcepts";
import InheritanceAndPolymorphism from "./pages4/InheritanceAndPolymorphism";
import Project from "./pages4/JavaProjects";
import MCQ from "./pages4/JavaMcq";
import JavaInterviewQA from "./pages4/JavaInterviewQ&A";

// ---------------- Dashboard ----------------
import Dashboard from "./components/Dashboard";
import MyTasks from "./pages5/MyTask";
import MyProjects from "./pages5/MyProjects";
import Reports from "./components/Reports";
import Settings from "./components/Settings";

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          {/* Core Routes */}
          <Route path="/" element={<Splash />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/home" element={<Home />} />

          {/* HTML Routes */}
          <Route path="/html" element={<HtmlPage />} />
          <Route path="/html/introduction" element={<IntroductionComp />} />
          <Route path="/html/evolution" element={<Evolution />} />
          <Route path="/html/elements" element={<Elements />} />
          <Route path="/html/attributes" element={<Attributes />} />
          <Route path="/html/forms" element={<Forms />} />
          <Route path="/html/tables" element={<Tables />} />
          <Route path="/html/media" element={<Media />} />
          <Route path="/html/projects" element={<Projects />} />
          <Route path="/html/mcq" element={<Mcq />} />
          <Route path="/html/interview" element={<HtmlInterviewQA />} />

          {/* CSS Routes */}
          <Route path="/css" element={<CssPage />} />
          <Route path="/css/introduction" element={<IntroductionPages2 />} />
          <Route path="/css/syntax" element={<SyntaxSelectors />} />
          <Route path="/css/colors" element={<ColorsBackground />} />
          <Route path="/css/boxmodel" element={<BoxModel />} />
          <Route path="/css/text" element={<TextsAndFonts />} />
          <Route path="/css/flexbox" element={<Flexbox />} />
          <Route path="/css/grid" element={<GridLayout />} />
          <Route path="/css/positioning" element={<PositionDisplay />} />
          <Route path="/css/animations" element={<AnimationsAndTransitions />} />
          <Route path="/css/projects" element={<ProjectsAndPractice />} />

          {/* JavaScript Routes */}
          <Route path="/javascript" element={<JsPage />} />
          <Route path="/js/introduction" element={<Introduction />} />
          <Route path="/js/syntax" element={<JsSyntaxAndVariables />} />
          <Route path="/js/datatypes" element={<JsDataTypes />} />
          <Route path="/js/operators" element={<JsOperatorsExpressions />} />
          <Route path="/js/controlflow" element={<JsControlFlow />} />
          <Route path="/js/functions" element={<JsFunctions />} />
          <Route path="/js/objects-arrays" element={<JsObjectsAndArrays />} />
          <Route path="/js/projects" element={<JsProjects />} />
          <Route path="/js/mcqs" element={<JsMCQ />} />
          <Route path="/js/interview" element={<JsInterviewQA />} />

          {/* Java Routes */}
          <Route path="/java" element={<CoreJavaCard />} />
          <Route path="/corejava/introduction" element={<JavaIntroduction />} />
          <Route path="/corejava/datatypes" element={<DataTypes />} />
          <Route path="/corejava/operators" element={<Operators />} />
          <Route path="/corejava/methods" element={<MethodsFunctions />} />
          <Route path="/corejava/controlflow" element={<ControlFlow />} />
          <Route path="/corejava/oop" element={<OOPConcepts />} />
          <Route path="/corejava/inheritance" element={<InheritanceAndPolymorphism />} />
          <Route path="/corejava/project" element={<Project />} />
          <Route path="/corejava/mcq" element={<MCQ />} />
          <Route path="/corejava/interview" element={<JavaInterviewQA />} />

          {/* Dashboard Routes */}
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/tasks" element={<MyTasks />} />
          <Route path="/myprojects" element={<MyProjects />} />
          <Route path="/reports" element={<Reports />} />

          {/* Settings */}
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
