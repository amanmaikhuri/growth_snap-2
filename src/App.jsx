import {
  createBrowserRouter,
  RouterProvider,
  Outlet,
} from "react-router-dom";

import Header from "./components/Header";

// Core Pages
import HomePage from "./components/HomePage";
import Dashboard from "./components/Dashboard";
import ErrorPage from "./components/ErrorPage";
import ContactPage from "./components/ContactPage";

// Growth
import GrowthSnap from "./components/GrowthSnap";
import GrowthSnapHome from "./components/GrowthSnapHome";

// Paste
import Pastes from "./components/Pastes";
import PasteList from "./components/PasteList";
import PastesView from "./components/PastesView";

// Tools
import ExpenseTracker from "./components/ExpenseTracker";
import MoodLogger from "./components/MoodLogger";
import ToDoList from "./components/ToDoList";
import AiSummariser from "./components/AiSummariser";

// Mental System (🔥 grouped properly)
import Meditation from "./components/Meditation";
import Journal from "./components/Journal";
import Mindfulness from "./components/Mindfulness";
import MoveSnap from "./components/MoveSnap";
import BreathingExercise from "./components/BreathingExcercise";

// AI
import Shreeya from "./components/Shreeya";

// Auth
import LogInPage from "./components/LogInPage";

/* ---------------- LAYOUT ---------------- */

const Layout = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50 to-purple-100">

      {/* HEADER */}
      <div className="fixed top-0 left-0 right-0 z-50 backdrop-blur-lg bg-white/70 border-b border-slate-200">
        <Header />
      </div>

      {/* CONTENT */}
      <main className="pt-10 px-3 md:px-6">
        <div className="max-w-[1100px] mx-auto">

          <div className="animate-fadeIn">
            <Outlet />
          </div>

          <div className="h-10" /> {/* bottom spacing */}
        </div>
      </main>
    </div>
  );
};

/* ---------------- ROUTES ---------------- */

const router = createBrowserRouter([
  {
    element: <Layout />, // 🔥 ALL pages inside layout now
    children: [

      // Home
      { path: "/", element: <HomePage /> },

      // Dashboard
      { path: "/dashboard", element: <Dashboard /> },

      // Growth
      { path: "/growth", element: <GrowthSnapHome /> },
      { path: "/growth/new", element: <GrowthSnap /> },

      // Paste
      {
        path: "/paste",
        children: [
          { index: true, element: <Pastes /> },
          { path: "all", element: <PasteList /> },
          { path: ":id", element: <PastesView /> },
        ],
      },

      // Tools
      { path: "/expense", element: <ExpenseTracker /> },
      { path: "/mood", element: <MoodLogger /> },
      { path: "/todo", element: <ToDoList /> },
      { path: "/ai", element: <AiSummariser /> },

      // 🔥 Mental System (grouped)
      {
        path: "/mind",
        children: [
          { path: "meditation", element: <Meditation /> },
          { path: "journal", element: <Journal /> },
          { path: "mindfulness", element: <Mindfulness /> },
          { path: "move", element: <MoveSnap /> },
          { path: "breathing", element: <BreathingExercise /> },
        ],
      },

      // AI
      { path: "/chat", element: <Shreeya /> },

      // Contact
      { path: "/contact", element: <ContactPage /> },
    ],
  },

  // Auth (no layout)
  {
    path: "/login",
    element: <LogInPage />,
  },

  // 404
  {
    path: "*",
    element: <ErrorPage />,
  },
]);

/* ---------------- APP ---------------- */

function App() {
  return <RouterProvider router={router} />;
}

export default App;