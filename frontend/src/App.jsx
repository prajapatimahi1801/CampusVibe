import React, { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Route, Routes, useNavigate, useParams } from "react-router-dom";
import { ArrowRight, CalendarDays, MapPin, Clock3, Users, Search, Menu, X, Sparkles, Ticket, ShieldCheck, GraduationCap, Instagram, Mail, Phone, Plus, Pencil, Trash2, LogOut, LayoutDashboard, CheckCircle2, AlertCircle } from "lucide-react";
import api from "./api";

const fallbackEvents = [
  { _id:"sample1", title:"InnovateX – Tech Fest", category:"Technical", description:"A day of coding battles, robotics, creative problem-solving and future-focused ideas. Bring your curiosity and compete with the best minds on campus.", date:"2026-12-15", time:"10:00 AM", venue:"Main Auditorium", capacity:180, registeredCount:126, image:"https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000" },
  { _id:"sample2", title:"Rhythm – Cultural Night", category:"Cultural", description:"Celebrate music, dance, art and the incredible talent of our campus community in one unforgettable evening.", date:"2026-12-20", time:"5:30 PM", venue:"Open Air Theatre", capacity:250, registeredCount:194, image:"https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1000" },
  { _id:"sample3", title:"Campus Premier League", category:"Sports", description:"Team up, show your sportsmanship and compete in an energetic inter-department tournament.", date:"2027-01-08", time:"8:00 AM", venue:"College Sports Ground", capacity:120, registeredCount:72, image:"https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=1000" },
  { _id:"sample4", title:"Design Thinking Workshop", category:"Workshop", description:"Learn to turn real-world problems into meaningful ideas through collaboration and hands-on activities.", date:"2027-01-14", time:"11:00 AM", venue:"Seminar Hall 2", capacity:80, registeredCount:48, image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1000" }
];

const formatDate = (value) => value ? new Date(value).toLocaleDateString("en-IN", { day:"2-digit", month:"short", year:"numeric" }) : "Date to be announced";
const categories = ["All", "Technical", "Cultural", "Sports", "Workshop", "Other"];

function App() {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem("campus_user")); } catch { return null; }
  });
  const [toast, setToast] = useState("");
  const navigate = useNavigate();

  const notify = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  };
  const login = (data) => {
    localStorage.setItem("campus_token", data.token);
    localStorage.setItem("campus_user", JSON.stringify(data.user));
    setUser(data.user);
  };
  const logout = () => {
    localStorage.removeItem("campus_token");
    localStorage.removeItem("campus_user");
    setUser(null);
    notify("You have been logged out.");
    navigate("/");
  };

  return <>
    <Navbar user={user} logout={logout}/>
    <main>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/events" element={<Events user={user} notify={notify}/>}/>
        <Route path="/events/:id" element={<EventDetails user={user} notify={notify}/>}/>
        <Route path="/login" element={<Auth mode="login" onAuth={login} notify={notify}/>}/>
        <Route path="/signup" element={<Auth mode="signup" onAuth={login} notify={notify}/>}/>
        <Route path="/dashboard" element={<Dashboard user={user} notify={notify}/>}/>
        <Route path="/admin" element={<Admin user={user} notify={notify}/>}/>
        <Route path="*" element={<NotFound/>}/>
      </Routes>
    </main>
    <Footer/>
    {toast && <div className="toast"><CheckCircle2 size={18}/>{toast}</div>}
  </>;
}

function Navbar({user, logout}) {
  const [open, setOpen] = useState(false);
  return <header className="nav-wrap"><nav className="nav container">
    <Link to="/" className="brand"><span className="brand-mark"><Sparkles size={19}/></span><span>campus<span className="brand-accent">vibe</span></span></Link>
    <button className="mobile-toggle" onClick={()=>setOpen(!open)} aria-label="Toggle menu">{open?<X/>:<Menu/>}</button>
    <div className={`nav-links ${open?"nav-open":""}`}>
      <NavLink to="/" onClick={()=>setOpen(false)}>Home</NavLink>
      <NavLink to="/events" onClick={()=>setOpen(false)}>Explore events</NavLink>
      {user && <NavLink to="/dashboard" onClick={()=>setOpen(false)}>My dashboard</NavLink>}
      {user?.role==="admin" && <NavLink to="/admin" onClick={()=>setOpen(false)}>Admin</NavLink>}
      {user ? <button className="btn btn-outline btn-small" onClick={()=>{logout();setOpen(false)}}><LogOut size={15}/> Logout</button> :
        <div className="nav-actions"><Link className="login-link" to="/login" onClick={()=>setOpen(false)}>Log in</Link><Link className="btn btn-primary btn-small" to="/signup" onClick={()=>setOpen(false)}>Join campus <ArrowRight size={15}/></Link></div>}
    </div>
  </nav></header>;
}

function Home() {
  const [events, setEvents] = useState([]);
  useEffect(()=>{api.get("/events").then(r=>setEvents(r.data.slice(0,3))).catch(()=>setEvents(fallbackEvents.slice(0,3)));},[]);
  const list = events.length ? events : fallbackEvents.slice(0,3);
  return <>
    <section className="hero">
      <div className="hero-glow glow-one"></div><div className="hero-glow glow-two"></div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-dot"></span> YOUR CAMPUS. YOUR MOMENT.</div>
          <h1>Make campus<br/>life <span className="gradient-text">unforgettable.</span></h1>
          <p className="hero-lead">Discover experiences, meet your people, and be part of something bigger. Your next favourite campus memory starts here.</p>
          <div className="hero-buttons"><Link to="/events" className="btn btn-primary btn-large">Explore events <ArrowRight size={18}/></Link><a href="#about" className="btn btn-ghost btn-large">Discover campus <ArrowRight size={17}/></a></div>
          <div className="hero-proof"><div className="avatar-stack"><span>R</span><span>A</span><span>K</span><span>M</span></div><div><strong>One campus, endless possibilities</strong><small>Find your next thing to be part of</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="hero-image-main"><img src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200" alt="Students enjoying a live campus event"/></div>
          <div className="floating-card float-top"><span className="float-icon"><CalendarDays size={18}/></span><div><strong>Something's happening</strong><small>Find your next event</small></div></div>
          <div className="floating-card float-bottom"><div className="live-dot"></div><div><strong>Be there. Be part of it.</strong><small>Memories are made together</small></div></div>
          <div className="hero-sticker"><Sparkles size={23}/><span>Explore<br/>more</span></div>
        </div>
      </div>
      <div className="hero-bottom container"><span>DISCOVER</span><div></div><span>CONNECT</span><div></div><span>EXPERIENCE</span></div>
    </section>
    <section className="stats-strip"><div className="container stats-grid"><div><strong>01</strong><span>One campus community</span></div><div><strong>∞</strong><span>Possibilities to explore</span></div><div><strong>100%</strong><span>Your experience, your way</span></div></div></section>
    <section className="section container" id="events"><div className="section-heading"><div><div className="eyebrow dark-eyebrow">WHAT'S COMING UP</div><h2>Find your <span className="gradient-text">next moment.</span></h2><p>From big ideas to big celebrations, there's a place for you.</p></div><Link to="/events" className="text-link">View all events <ArrowRight size={17}/></Link></div>
      <div className="event-grid">{list.map(e=><EventCard key={e._id} event={e}/>)}</div>
    </section>
    <section className="feature-section" id="about"><div className="container feature-grid"><div className="feature-art"><img src="https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1000" alt="Students collaborating at a college event"/><div className="feature-note"><Sparkles size={18}/><span>Make it<br/><b>your campus story.</b></span></div></div><div className="feature-copy"><div className="eyebrow dark-eyebrow">MORE THAN AN EVENT</div><h2>Find your people.<br/><span className="gradient-text">Find your spark.</span></h2><p>CampusVibe brings every campus experience together in one place. Discover events that match your interests, register in a few clicks and keep track of everything you're looking forward to.</p><div className="feature-points"><div><span><Ticket size={19}/></span><div><b>Easy event registration</b><small>Save your spot without the hassle.</small></div></div><div><span><Users size={19}/></span><div><b>Made for campus life</b><small>Technical, cultural, sports and more.</small></div></div><div><span><ShieldCheck size={19}/></span><div><b>Your events, in one place</b><small>Keep your registrations organised.</small></div></div></div><Link to="/events" className="btn btn-dark btn-large">Explore the calendar <ArrowRight size={17}/></Link></div></div></section>
    <section className="cta-section container"><div><div className="eyebrow">YOUR CAMPUS IS CALLING</div><h2>Don't just hear about it.<br/><span>Be part of it.</span></h2><p>Sign up and find the experiences waiting for you.</p></div><Link to="/signup" className="btn btn-light btn-large">Get started <ArrowRight size={18}/></Link></section>
  </>;
}

function EventCard({event}) {
  const image = event.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000";
  return <article className="event-card">
    <Link to={`/events/${event._id}`} className="event-image"><img src={image} alt={event.title}/><span className="category-pill">{event.category}</span><span className="image-arrow"><ArrowRight size={18}/></span></Link>
    <div className="event-card-body"><div className="event-date"><CalendarDays size={14}/>{formatDate(event.date)}</div><h3><Link to={`/events/${event._id}`}>{event.title}</Link></h3><p>{event.description}</p><div className="event-meta"><span><Clock3 size={14}/>{event.time}</span><span><MapPin size={14}/>{event.venue}</span></div><Link to={`/events/${event._id}`} className="card-link">Event details <ArrowRight size={15}/></Link></div>
  </article>;
}

function Events({user, notify}) {
  const [events,setEvents]=useState([]);
  const [category,setCategory]=useState("All");
  const [search,setSearch]=useState("");
  const [loading,setLoading]=useState(true);
  useEffect(()=>{api.get("/events").then(r=>setEvents(r.data)).catch(()=>setEvents(fallbackEvents)).finally(()=>setLoading(false));},[]);
  const filtered=useMemo(()=>events.filter(e=>(category==="All"||e.category===category)&&`${e.title} ${e.description}`.toLowerCase().includes(search.toLowerCase())),[events,category,search]);
  return <section className="page-section container"><div className="page-intro"><div className="eyebrow dark-eyebrow">THE CAMPUS CALENDAR</div><h1>Explore <span className="gradient-text">what's on.</span></h1><p>Find the events, workshops and experiences you'll remember.</p></div>
    <div className="filter-bar"><div className="search-box"><Search size={18}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search events..."/></div><div className="category-filters">{categories.map(c=><button key={c} className={category===c?"filter-active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div></div>
    {loading?<div className="empty-state">Loading events...</div>:filtered.length?<div className="event-grid">{filtered.map(e=><EventCard key={e._id} event={e}/>)}</div>:<div className="empty-state"><CalendarDays size={32}/><h3>No events found</h3><p>Try another search or category.</p></div>}
  </section>;
}

function EventDetails({user,notify}) {
  const {id}=useParams(); const [event,setEvent]=useState(null); const [error,setError]=useState("");
  useEffect(()=>{api.get(`/events/${id}`).then(r=>setEvent(r.data)).catch(()=>setError("This event could not be found. If you are previewing the sample design, open the Events page."));},[id]);
  const register=async()=>{if(!user){notify("Please log in to register.");return;}try{const r=await api.post(`/registrations/${id}`);notify(r.data.message);}catch(e){notify(e.response?.data?.message||"Could not register. Please try again.");}};
  if(error)return <div className="container empty-state page-section"><AlertCircle/><h3>{error}</h3><Link className="btn btn-primary" to="/events">Back to events</Link></div>;
  if(!event)return <div className="container empty-state page-section">Loading event...</div>;
  return <section className="container detail-section"><Link to="/events" className="back-link">← All events</Link><div className="detail-layout"><div><img className="detail-image" src={event.image||fallbackEvents[0].image} alt={event.title}/><span className="category-pill detail-category">{event.category}</span><h1>{event.title}</h1><p className="detail-description">{event.description}</p><div className="detail-facts"><div><CalendarDays/><span><small>DATE</small><b>{formatDate(event.date)}</b></span></div><div><Clock3/><span><small>TIME</small><b>{event.time}</b></span></div><div><MapPin/><span><small>VENUE</small><b>{event.venue}</b></span></div><div><Users/><span><small>AVAILABLE SEATS</small><b>{Math.max(0,event.capacity-(event.registeredCount||0))} / {event.capacity}</b></span></div></div></div><aside className="register-panel"><span className="eyebrow dark-eyebrow">SAVE YOUR SPOT</span><h3>Be part of the experience.</h3><p>Register now and keep your campus calendar full.</p><button className="btn btn-primary btn-full" onClick={register}>Register for event <ArrowRight size={17}/></button><small className="muted">Free registration · Limited seats</small></aside></div></section>;
}

function Auth({mode,onAuth,notify}) {
  const signup=mode==="signup"; const navigate=useNavigate();
  const [form,setForm]=useState({name:"",email:"",password:"",enrollmentNo:"",department:""});
  const [busy,setBusy]=useState(false); const update=(e)=>setForm({...form,[e.target.name]:e.target.value});
  const submit=async(e)=>{e.preventDefault();setBusy(true);try{const {data}=await api.post(`/auth/${signup?"signup":"login"}`,form);onAuth(data);notify(`Welcome${data.user.name?`, ${data.user.name}`:""}!`);navigate(data.user.role==="admin"?"/admin":"/dashboard");}catch(err){notify(err.response?.data?.message||"Could not connect. Check that the backend is running.");}finally{setBusy(false);}};
  return <section className="auth-section"><div className="auth-card"><div className="auth-icon"><GraduationCap size={26}/></div><div className="eyebrow dark-eyebrow">{signup?"JOIN THE COMMUNITY":"WELCOME BACK"}</div><h1>{signup?"Create your account.":"Good to see you."}</h1><p>{signup?"Your next campus experience is just a few clicks away.":"Log in to manage your campus experiences."}</p><form onSubmit={submit} className="form">
    {signup&&<><label>Full name<input name="name" value={form.name} onChange={update} placeholder="Your full name" required/></label><label>Enrollment number <span className="optional">(optional)</span><input name="enrollmentNo" value={form.enrollmentNo} onChange={update} placeholder="e.g. 24CS001"/></label><label>Department <span className="optional">(optional)</span><input name="department" value={form.department} onChange={update} placeholder="e.g. Computer Science"/></label></>}
    <label>Email address<input type="email" name="email" value={form.email} onChange={update} placeholder="you@college.edu" required/></label><label>Password<input type="password" name="password" value={form.password} onChange={update} placeholder="At least 6 characters" minLength="6" required/></label>
    <button disabled={busy} className="btn btn-primary btn-full">{busy?"Please wait...":signup?"Create account":"Log in"} <ArrowRight size={17}/></button>
  </form><div className="auth-switch">{signup?"Already have an account?":"New to CampusVibe?"} <Link to={signup?"/login":"/signup"}>{signup?"Log in":"Create an account"}</Link></div></div></section>;
}

function Dashboard({user,notify}) {
  const [registrations,setRegistrations]=useState([]); const [loading,setLoading]=useState(true);
  useEffect(()=>{api.get("/registrations/my/list").then(r=>setRegistrations(r.data)).catch(()=>notify("Please log in to view your dashboard.")).finally(()=>setLoading(false));},[]);
  if(!user)return <section className="container page-section empty-state"><h2>Login required</h2><p>Please log in to see your registrations.</p><Link className="btn btn-primary" to="/login">Log in</Link></section>;
  return <section className="container page-section"><div className="dashboard-heading"><div><div className="eyebrow dark-eyebrow">YOUR CAMPUS SPACE</div><h1>Hey, {user.name.split(" ")[0]}<span className="gradient-text">.</span></h1><p>Here's what's happening with your events.</p></div><div className="profile-chip"><span>{user.name[0]?.toUpperCase()}</span><div><b>{user.name}</b><small>{user.email}</small></div></div></div><div className="dashboard-stats"><div><Ticket/><b>{registrations.length}</b><span>Total registrations</span></div><div><CalendarDays/><b>{registrations.filter(r=>r.status==="Confirmed").length}</b><span>Confirmed events</span></div><div><GraduationCap/><b>{user.department||"Student"}</b><span>Your department</span></div></div><div className="table-heading"><div><h2>My registrations</h2><p>Your upcoming campus experiences, all in one place.</p></div><Link to="/events" className="btn btn-primary btn-small">Find events <ArrowRight size={15}/></Link></div>
    {loading?<div className="empty-state">Loading...</div>:registrations.length?<div className="registration-list">{registrations.map(r=><div className="registration-row" key={r._id}><div className="reg-date"><b>{r.event?new Date(r.event.date).getDate():"--"}</b><span>{r.event?new Date(r.event.date).toLocaleDateString("en",{month:"short"}):"N/A"}</span></div><div className="reg-info"><b>{r.event?.title||"Event removed"}</b><span>{r.event?.venue||"—"} · {r.event?formatDate(r.event.date):""}</span></div><span className={`status ${r.status==="Confirmed"?"status-ok":"status-cancel"}`}>{r.status}</span></div>)}</div>:<div className="empty-state"><Ticket size={32}/><h3>Your story starts here</h3><p>You haven't registered for any events yet.</p><Link to="/events" className="btn btn-primary">Explore events <ArrowRight size={16}/></Link></div>}
  </section>;
}

function Admin({user,notify}) {
  const [events,setEvents]=useState([]); const [regs,setRegs]=useState([]); const [showForm,setShowForm]=useState(false); const [editing,setEditing]=useState(null);
  const blank={title:"",category:"Technical",description:"",date:"",time:"10:00 AM",venue:"",capacity:100,image:""};
  const [form,setForm]=useState(blank);
  const load=()=>Promise.all([api.get("/events"),api.get("/registrations/admin/all")]).then(([a,b])=>{setEvents(a.data);setRegs(b.data);}).catch(()=>notify("Admin data could not load. Check your admin login and backend."));
  useEffect(()=>{if(user?.role==="admin")load();},[user]);
  if(!user)return <div className="container page-section empty-state"><h2>Admin login required</h2><Link className="btn btn-primary" to="/login">Log in</Link></div>;
  if(user.role!=="admin")return <div className="container page-section empty-state"><ShieldCheck/><h2>Admin access only</h2><p>Your account does not have admin permission.</p></div>;
  const openNew=()=>{setEditing(null);setForm(blank);setShowForm(true);};
  const openEdit=(e)=>{setEditing(e._id);setForm({...e,date:new Date(e.date).toISOString().slice(0,10)});setShowForm(true);};
  const save=async(e)=>{e.preventDefault();try{if(editing)await api.put(`/events/${editing}`,form);else await api.post("/events",form);notify(editing?"Event updated":"Event created");setShowForm(false);load();}catch(err){notify(err.response?.data?.message||"Could not save event");}};
  const remove=async(id)=>{if(!window.confirm("Delete this event and its registrations?"))return;try{await api.delete(`/events/${id}`);notify("Event deleted");load();}catch{notify("Could not delete event");}};
  return <section className="container page-section"><div className="dashboard-heading"><div><div className="eyebrow dark-eyebrow">CONTROL CENTRE</div><h1>Admin <span className="gradient-text">dashboard.</span></h1><p>Manage events and keep campus experiences running.</p></div><button className="btn btn-primary" onClick={openNew}><Plus size={17}/> Add new event</button></div><div className="dashboard-stats"><div><CalendarDays/><b>{events.length}</b><span>Total events</span></div><div><Users/><b>{regs.length}</b><span>Registrations</span></div><div><CheckCircle2/><b>{regs.filter(r=>r.status==="Confirmed").length}</b><span>Confirmed</span></div></div>
    {showForm&&<div className="modal-backdrop"><form className="event-form-modal" onSubmit={save}><div className="modal-title"><h2>{editing?"Edit event":"Create an event"}</h2><button type="button" className="icon-button" onClick={()=>setShowForm(false)}><X/></button></div><div className="form-grid"><label>Event title<input required value={form.title} onChange={e=>setForm({...form,title:e.target.value})}/></label><label>Category<select value={form.category} onChange={e=>setForm({...form,category:e.target.value})}>{categories.filter(c=>c!=="All").map(c=><option key={c}>{c}</option>)}</select></label><label>Date<input type="date" required value={form.date} onChange={e=>setForm({...form,date:e.target.value})}/></label><label>Time<input required value={form.time} onChange={e=>setForm({...form,time:e.target.value})}/></label><label>Venue<input required value={form.venue} onChange={e=>setForm({...form,venue:e.target.value})}/></label><label>Seat capacity<input type="number" min="1" required value={form.capacity} onChange={e=>setForm({...form,capacity:Number(e.target.value)})}/></label><label className="full-field">Image URL (optional)<input value={form.image} onChange={e=>setForm({...form,image:e.target.value})}/></label><label className="full-field">Description<textarea required rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})}/></label></div><button className="btn btn-primary btn-full">Save event</button></form></div>}
    <div className="table-heading"><div><h2>Manage events</h2><p>Create, update or remove campus events.</p></div></div><div className="admin-event-list">{events.map(e=><div className="admin-event-row" key={e._id}><div><span className="category-text">{e.category}</span><b>{e.title}</b><small>{formatDate(e.date)} · {e.venue}</small></div><span className="admin-count">{e.registeredCount||0} / {e.capacity} registered</span><div className="row-actions"><button onClick={()=>openEdit(e)} aria-label="Edit event"><Pencil size={16}/></button><button onClick={()=>remove(e._id)} aria-label="Delete event"><Trash2 size={16}/></button></div></div>)}</div>
    <div className="table-heading"><div><h2>Student registrations</h2><p>Latest registrations across all events.</p></div></div><div className="table-scroll"><table><thead><tr><th>Student</th><th>Event</th><th>Enrollment</th><th>Status</th></tr></thead><tbody>{regs.map(r=><tr key={r._id}><td>{r.student?.name}<small>{r.student?.email}</small></td><td>{r.event?.title||"Removed event"}</td><td>{r.student?.enrollmentNo||"—"}</td><td><span className="status status-ok">{r.status}</span></td></tr>)}</tbody></table>{!regs.length&&<p className="empty-inline">No registrations yet.</p>}</div>
  </section>;
}

function NotFound(){return <div className="container page-section empty-state"><h1>Page not found</h1><Link to="/" className="btn btn-primary">Back home</Link></div>}

function Footer(){return <footer className="footer"><div className="container footer-main"><div><Link to="/" className="brand footer-brand"><span className="brand-mark"><Sparkles size={19}/></span><span>campus<span className="brand-accent">vibe</span></span></Link><p>Making campus life more connected, one event at a time.</p></div><div className="footer-links"><div><b>Explore</b><Link to="/">Home</Link><Link to="/events">Events</Link><Link to="/signup">Join campus</Link></div><div><b>Get in touch</b><a href="mailto:events@college.edu"><Mail size={14}/> events@college.edu</a><span><Phone size={14}/> College event office</span><span><Instagram size={14}/> @campusvibe</span></div></div></div><div className="container footer-bottom"><span>© {new Date().getFullYear()} CampusVibe. College Event Management System.</span><span>Made for campus communities ✦</span></div></footer>}

export default App;
