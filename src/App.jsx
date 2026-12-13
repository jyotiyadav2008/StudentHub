import { useState, useEffect } from "react";
import {
  LayoutDashboard,
  CalendarCheck,
  BookOpen,
  FileText,
  Clock,
  ListTodo,
  Settings,
  Search,
  Bell,
  Moon,
  Sun,
  Plus,
  CheckCircle2,
  GraduationCap,
  TrendingUp,
  Menu,
  X,
  Trash2,
  Sparkles,
} from "lucide-react";

import "./App.css";
const getSavedData = (key, defaultValue) => {
  const savedData = localStorage.getItem(key);

  return savedData ? JSON.parse(savedData) : defaultValue;
};

function App() {
  const [noteTitle, setNoteTitle] = useState("");

const [attendance, setAttendance] = useState([
  { id: 1, subject: "Data Structures", total: 40, present: 34 },
  { id: 2, subject: "Web Development", total: 35, present: 30 },
  { id: 3, subject: "Computer Networks", total: 38, present: 32 },
  { id: 4, subject: "Digital Logic", total: 30, present: 24 },
]);

const [selectedSubject, setSelectedSubject] = useState("all");

const markAttendance = (id, status) => {
  setAttendance((previous) =>
    previous.map((item) =>
      item.id === id
        ? {
            ...item,
            total: item.total + 1,
            present: item.present + (status === "present" ? 1 : 0),
          }
        : item
    )
  );
};

const totalClasses = attendance.reduce((sum, item) => sum + item.total, 0);
const totalPresent = attendance.reduce((sum, item) => sum + item.present, 0);
const overallPercentage = totalClasses
  ? Math.round((totalPresent / totalClasses) * 100)
  : 0;


  const [activePage, setActivePage] = useState("Dashboard");
  const [darkMode, setDarkMode] = useState(true);
  
  const [tasks, setTasks] = useState(() =>
  getSavedData("studenthub-tasks", [])
);


const [notes, setNotes] = useState(() =>
  getSavedData("studenthub-notes", [])
);
  

  const [newTask, setNewTask] = useState("");
  const [newNote, setNewNote] = useState("");

  const menuItems = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Attendance", icon: CalendarCheck },
    { name: "Assignments", icon: BookOpen },
    { name: "Notes", icon: FileText },
    { name: "Timetable", icon: Clock },
    { name: "To-Do List", icon: ListTodo },
    { name: "Settings", icon: Settings },
  ];

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task
      )
    );
  };

  const addTask = () => {
    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      { id: Date.now(), title: newTask, done: false },
    ]);
    setNewTask("");
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };
const addNote = () => {
  if (!noteTitle.trim() || !newNote.trim()) return;

  setNotes([
    ...notes,
    {
      id: Date.now(),
      title: noteTitle,
      text: newNote,
    },
  ]);

  setNoteTitle("");
  setNewNote("");
};
const [assignments, setAssignments] = useState(() =>
  getSavedData("studenthub-assignments", [
  {
    id: 1,
    title: "HTML & CSS Project",
    subject: "Web Development",
    dueDate: "2026-12-20",
    completed: false,
  },
  {
    id: 2,
    title: "Sorting Algorithms",
    subject: "Data Structures",
    dueDate: "2026-12-18",
    
completed: true,
  },
  ])
);

const [assignmentTitle, setAssignmentTitle] = useState("");
const [assignmentSubject, setAssignmentSubject] = useState("");
const [assignmentDate, setAssignmentDate] = useState("");

// Add Assignment

const addAssignment = () => {
  if (
    !assignmentTitle.trim() ||
    !assignmentSubject.trim() ||
    !assignmentDate
  ) return;

  setAssignments([
    ...assignments,
    {
      id: Date.now(),
      title: assignmentTitle,
      subject: assignmentSubject,
      dueDate: assignmentDate,
      completed: false,
    },
  ]);

  setAssignmentTitle("");
  setAssignmentSubject("");
  setAssignmentDate("");
};

// Complete Assignment

const toggleAssignment = (id) => {
  setAssignments(
    assignments.map((item) =>
      item.id === id
        ? { ...item, completed: !item.completed }
        : item
    )
  );
};

// Delete Assignment

const deleteAssignment = (id) => {
  setAssignments(
    assignments.filter((item) => item.id !== id)
  );
};
useEffect(() => {
  localStorage.setItem("studenthub-notes", JSON.stringify(notes));
}, [notes]);

useEffect(() => {
  localStorage.setItem("studenthub-tasks", JSON.stringify(tasks));
}, [tasks]);

useEffect(() => {
  localStorage.setItem(
    "studenthub-assignments",
    JSON.stringify(assignments)
  );
}, [assignments]);

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">
            <GraduationCap size={27} />
          </div>
          <h2>Student<span>Hub</span></h2>
        </div>

        <p className="menu-label">MENU</p>
<nav>
  {menuItems.map((item) => {
    const Icon = item.icon;

    return (
      <button
        key={item.name}
        className={`nav-item ${activePage === item.name ? "active" : ""}`}
        onClick={() => setActivePage(item.name)}
      >
        <Icon size={19} />
        <span>{item.name}</span>
      </button>
    );
  })}
</nav>
        

        <div className="sidebar-bottom">
          <div className="upgrade-card">
            <Sparkles size={22} />
            <h4>Stay Organized!</h4>
            <p>Make every study day productive.</p>
          </div>
          <p className="version">StudentHub v1.0</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <p className="date-text">SATURDAY, DECEMBER 12, 2026</p>
            <h2>{activePage}</h2>
          </div>

          <div className="top-actions">
            <div className="search-box">
              <Search size={18} />
              <input placeholder="Search anything..." />
            </div>

            <button
              className="icon-btn"
              onClick={() => setDarkMode(!darkMode)}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button className="icon-btn notification">
              <Bell size={20} />
            </button>

            <div className="profile">
              <div className="avatar">J</div>
              <div>
                <h4>Student</h4>
                <p>My Profile</p>
              </div>
            </div>
          </div>
        </header>

        {activePage === "Dashboard" && (
          <>
            <section className="welcome-banner">
              <div>
                <p className="welcome-tag">YOUR PERSONAL STUDY SPACE</p>
                <h1>Welcome back! <span>👋</span></h1>
                <p>Stay focused, keep learning and achieve your goals.</p>
                <button
                  className="primary-btn"
                  onClick={() => setActivePage("To-Do List")}
                >
                  View My Tasks <TrendingUp size={17} />
                </button>
              </div>

              <div className="banner-art">
                <GraduationCap size={100} strokeWidth={1.2} />
                <Sparkles size={28} className="sparkle" />
              </div>
            </section>

            {/* Statistics */}
            <section className="stats-grid">
              <div className="stat-card purple">
                <div className="stat-icon"><CalendarCheck /></div>
                <p>Attendance</p>
                <h2>85%</h2>
                <span>Overall attendance</span>
              </div>

              <div className="stat-card pink">
                <div className="stat-icon"><BookOpen /></div>
                <p>Assignments</p>
                <h2>12</h2>
                <span>3 pending assignments</span>
              </div>

              <div className="stat-card blue">
                <div className="stat-icon"><FileText /></div>
                <p>Study Notes</p>
                <h2>{notes.length}</h2>
                <span>Total saved notes</span>
              </div>

              <div className="stat-card cyan">
                <div className="stat-icon"><CheckCircle2 /></div>
                <p>Tasks Completed</p>
                <h2>{tasks.filter((t) => t.done).length}</h2>
                <span>Keep going!</span>
              </div>
            </section>

            {/* Dashboard Sections */}
            <section className="dashboard-grid">

              <div className="panel attendance-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Attendance Overview</h3>
                    <p>Your monthly attendance</p>
                  </div>
                  <CalendarCheck size={22} />
                </div>

                <div className="attendance-circle">
                  <div>
                    <h2>85%</h2>
                    <span>Present</span>
                  </div>
                </div>

                <div className="attendance-info">
                  <span>● Present: 85%</span>
                  <span>● Absent: 15%</span>
                </div>
              </div>

              <div className="panel assignment-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Assignments</h3>
                    <p>Keep track of your work</p>
                  </div>
                  <BookOpen size={22} />
                </div>

                {[
                  ["Web Development", "HTML & CSS Project", "Pending"],
                  ["Data Structures", "Sorting Algorithms", "Completed"],
                  ["Computer Networks", "Network Assignment", "Pending"],
                ].map((item, index) => (
                  <div className="assignment-item" key={index}>
                    <div className="assignment-dot"></div>
                    <div className="assignment-details">
                      <h4>{item[0]}</h4>
                      <p>{item[1]}</p>
                    </div>
                    <span className={`status ${item[2].toLowerCase()}`}>
                      {item[2]}
                    </span>
                  </div>
                ))}
              </div>

              <div className="panel todo-panel">
                <div className="panel-heading">
                  <div>
                    <h3>My To-Do List</h3>
                    <p>Manage your daily tasks</p>
                  </div>
                  <ListTodo size={22} />
                </div>

                <div className="add-input">
                  <input
                    value={newTask}
                    onChange={(e) => setNewTask(e.target.value)}
                    placeholder="Add a new task..."
                    onKeyDown={(e) => e.key === "Enter" && addTask()}
                  />
                  <button onClick={addTask}><Plus size={19} /></button>
                </div>

                {tasks.map((task) => (
                  <div className="task-item" key={task.id}>
                    <label>
                      <input
                        type="checkbox"
                        checked={task.done}
                        onChange={() => toggleTask(task.id)}
                      />
                      <span className={task.done ? "completed" : ""}>
                        {task.title}
                      </span>
                    </label>
                    <button onClick={() => deleteTask(task.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="panel notes-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Quick Notes</h3>
                    <p>Your saved study notes</p>
                  </div>
                  <FileText size={22} />
                </div>

                <div className="add-input">
                  <input
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    placeholder="Write a quick note..."
                    onKeyDown={(e) => e.key === "Enter" && addNote()}
                  />
                  <button onClick={addNote}><Plus size={19} /></button>
                </div>

                {notes.map((note) => (
                  <div className="note-item" key={note.id}>
                    <div>
                      <h4>{note.title}</h4>
                      <p>{note.text}</p>
                    </div>
                    <button onClick={() => deleteNote(note.id)}>
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
              </div>

            </section>

            <footer>
              <p>Made with ♥ for better learning | StudentHub © 2026</p>
            </footer>
          </>
        )}

{activePage === "Attendance" && (
  <section className="attendance-page">

    <div className="attendance-welcome">
      <div>
        <h2>Attendance Tracker</h2>
        <p>Track your classes and monitor your attendance.</p>
      </div>
      <CalendarCheck size={40} />
    </div>

    <div className="attendance-stats">
      <div className="panel">
        <p>Overall Attendance</p>
        <h2>{overallPercentage}%</h2>
      </div>

      <div className="panel">
        <p>Total Classes</p>
        <h2>{totalClasses}</h2>
      </div>

      <div className="panel">
        <p>Classes Attended</p>
        <h2>{totalPresent}</h2>
      </div>

      <div className="panel">
        <p>Classes Missed</p>
        <h2>{totalClasses - totalPresent}</h2>
      </div>
    </div>

    <div className="panel attendance-table-panel">
      <div className="panel-heading">
        <div>
          <h3>Subject-wise Attendance</h3>
          <p>Manage your daily attendance</p>
        </div>
        <CalendarCheck />
      </div>

      {attendance.map((item) => {
        const percentage = Math.round(
          (item.present / item.total) * 100
        );

        return (
          <div className="attendance-row" key={item.id}>
            <span>{item.subject}</span>
            <span>{item.total}</span>
            <span>{item.present}</span>
            <span>{percentage}%</span>

            <div className="attendance-actions">
              <button onClick={() => markAttendance(item.id, "present")}>
                Present
              </button>
              <button onClick={() => markAttendance(item.id, "absent")}>
                Absent
              </button>
            </div>
          </div>
        );
      })}
    </div>
  </section>
)}

      {activePage === "Assignments" && (
  <section className="assignment-page">
    <div className="attendance-welcome">
      <div>
        <h2>My Assignments</h2>
        <p>Organize your assignments and never miss a deadline.</p>
      </div>
      <BookOpen size={40} />
    </div>

    <div className="attendance-stats">
      <div className="panel">
        <p>Total Assignments</p>
        <h2>{assignments.length}</h2>
      </div>
      <div className="panel">
        <p>Completed</p>
        <h2>{assignments.filter(a => a.completed).length}</h2>
      </div>
      <div className="panel">
        <p>Pending</p>
        <h2>{assignments.filter(a => !a.completed).length}</h2>
      </div>
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h3>Add New Assignment</h3>
          <p>Enter your assignment details</p>
        </div>
        <Plus />
      </div>

      <div className="assignment-form">
        <input
          placeholder="Assignment title"
          value={assignmentTitle}
          onChange={(e) => setAssignmentTitle(e.target.value)}
        />
        <input
          placeholder="Subject name"
          value={assignmentSubject}
          onChange={(e) => setAssignmentSubject(e.target.value)}
        />
        <input
          type="date"
          value={assignmentDate}
          onChange={(e) => setAssignmentDate(e.target.value)}
        />
        <button onClick={addAssignment}>
          <Plus size={17} /> Add Assignment
        </button>
      </div>
    </div>

    <div className="panel assignment-list">
      <div className="panel-heading">
        <div>
          <h3>All Assignments</h3>
          <p>Manage your academic work</p>
        </div>
        <FileText />
      </div>

      {assignments.map((item) => (
        <div className="assignment-item" key={item.id}>
          <div className="assignment-dot"></div>
          <div className="assignment-details">
            <h4>{item.title}</h4>
            <p>{item.subject} • Due: {item.dueDate}</p>
          </div>

          <span className={`status ${item.completed ? "completed" : "pending"}`}>
            {item.completed ? "Completed" : "Pending"}
          </span>

          <button
            className="assignment-action"
            onClick={() => toggleAssignment(item.id)}
          >
            {item.completed ? "Undo" : "Done"}
          </button>

          <button
            className="assignment-delete"
            onClick={() => deleteAssignment(item.id)}
          >
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      {assignments.length === 0 && (
        <p className="empty-message">No assignments added yet.</p>
      )}
    </div>
  </section>
)}
{activePage === "Notes" && (
  <section className="notes-page">
    <div className="attendance-welcome">
      <div>
        <h2>My Notes</h2>
        <p>Save your important study notes in one place.</p>
      </div>
      <FileText size={40} />
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h3>Create a New Note</h3>
          <p>Write something you want to remember.</p>
        </div>
        <Plus />
      </div>

      <div className="notes-form">
        <input
          placeholder="Note title"
          value={noteTitle}
          onChange={(e) => setNoteTitle(e.target.value)}
        />

        <textarea
          placeholder="Write your notes here..."
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
        />

        <button onClick={addNote}>
          <Plus size={17} /> Save Note
        </button>
      </div>
    </div>

    <div className="notes-grid">
      {notes.map((note) => (
        <div className="panel note-card" key={note.id}>
          <h3>{note.title}</h3>
          <p>{note.text}</p>
          <button onClick={() => deleteNote(note.id)}>
            <Trash2 size={16} /> Delete
          </button>
        </div>
      ))}

      {notes.length === 0 && (
        <p className="empty-message">No notes added yet.</p>
      )}
    </div>
  </section>
)}

{activePage === "Timetable" && (
  <section className="timetable-page">
    <div className="attendance-welcome">
      <div>
        <h2>My Timetable</h2>
        <p>Keep track of your daily classes.</p>
      </div>
      <Clock size={40} />
    </div>
 
    <div className="panel">
      <h3>Weekly Class Schedule</h3>

      <div className="table-wrapper">
        <table className="timetable-table">
          <thead>
            <tr>
              <th>Day</th>
              <th>9:00 - 10:00</th>
              <th>10:00 - 11:00</th>
              <th>11:00 - 12:00</th>
              <th>12:00 - 1:00</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monday</td>
              <td>DS</td>
              <td>Web Dev</td>
              <td>COA</td>
              <td>Maths</td>
            </tr>
            <tr>
              <td>Tuesday</td>
              <td>COA</td>
              <td>DS</td>
              <td>Maths</td>
              <td>Web Dev</td>
            </tr>
            <tr>
              <td>Wednesday</td>
              <td>Web Dev</td>
              <td>COA</td>
              <td>DS</td>
              <td>Maths</td>
            </tr>
            <tr>
              <td>Thursday</td>
              <td>Maths</td>
              <td>Web Dev</td>
              <td>COA</td>
              <td>DS</td>
            </tr>
            <tr>
              <td>Friday</td>
              <td>DS</td>
              <td>Maths</td>
              <td>Web Dev</td>
              <td>COA</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
)}

{activePage === "To-Do List" && (
  <section className="todo-page">
    <div className="attendance-welcome">
      <div>
        <h2>My To-Do List</h2>
        <p>Plan your tasks and complete your daily goals.</p>
      </div>
      <ListTodo size={40} />
    </div>

    <div className="panel">
      <div className="panel-heading">
        <div>
          <h3>Add a New Task</h3>
          <p>What do you want to complete today?</p>
        </div>
        <Plus />
      </div>

      <div className="add-input">
        <input
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          placeholder="Enter your task..."
          onKeyDown={(e) => e.key === "Enter" && addTask()}
        />
        <button onClick={addTask}>
          <Plus size={19} />
        </button>
      </div>
    </div>

    <div className="panel todo-list-panel">
      <div className="panel-heading">
        <div>
          <h3>My Tasks</h3>
          <p>{tasks.filter((task) => task.done).length} of {tasks.length} completed</p>
        </div>
        <CheckCircle2 />
      </div>

      {tasks.map((task) => (
        <div className="task-item" key={task.id}>
          <label>
            <input
              type="checkbox"
              checked={task.done}
              onChange={() => toggleTask(task.id)}
            />
            <span className={task.done ? "completed" : ""}>
              {task.title}
            </span>
          </label>

          <button onClick={() => deleteTask(task.id)}>
            <Trash2 size={16} />
          </button>
        </div>
      ))}

      {tasks.length === 0 && (
        <p className="empty-message">No tasks added yet.</p>
      )}
    </div>
  </section>
)}

{activePage === "Settings" && (
  <section className="settings-page">
    <div className="attendance-welcome">
      <div>
        <h2>Settings</h2>
        <p>Customize your StudentHub experience.</p>
      </div>
      <Settings size={40} />
    </div>

    <div className="panel settings-panel">
      <h3>Profile Information</h3>
      <div className="settings-profile">
        <div className="avatar">J</div>
        <div>
          <h4>Student</h4>
          <p>StudentHub User</p>
        </div>
      </div>
    </div>

    <div className="panel settings-panel">
      <h3>Appearance</h3>
      <p>Choose your preferred theme.</p>

      <div className="setting-row">
        <span>Dark Mode</span>
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="theme-toggle"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          {darkMode ? "Switch to Light" : "Switch to Dark"}
        </button>
      </div>
    </div>

    <div className="panel settings-panel">
      <h3>About StudentHub</h3>
      <p>Your personal student productivity dashboard.</p>
      <p>Version 1.0</p>
    </div>
  </section>
)}
      </main>
    </div>
  );
}

export default App;
