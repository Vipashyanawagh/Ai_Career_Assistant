
import { useEffect, useState } from "react";

import {
  UserRound,
  Mail,
  MapPin,
  Globe,
  Code2,
  GraduationCap,
  BriefcaseBusiness,
  Plus,
  Trash2,
  Download,
  ExternalLink,
  Sparkles,
  ArrowUpRight,
  Send,
  Eye,
  Pencil,
} from "lucide-react";

// Initial Portfolio Data
const initialData = {
  name: "Vipashyana Wagh",
  role: "Software Developer",
  subtitle: "MERN Stack Developer | Python Developer",
  email: "vipashyanawagh14@gmail.com",
  phone: "",
  location: "Indore, Madhya Pradesh",
  github: "https://github.com/Vipashyanawagh",
  linkedin: "",
  website: "",
  about:
    "I am a Computer Science Engineering student and Software Developer interested in building modern, scalable and user-friendly web applications. I work with React, Node.js, Express.js, MongoDB and Python. I enjoy learning new technologies, solving problems and turning ideas into practical digital solutions.",

  skills: [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Node.js",
    "Express.js",
    "MongoDB",
    "Python",
    "Django",
    "Tailwind CSS",
    "REST API",
    "Git & GitHub",
  ],

  education: [
    {
      degree: "B.Tech - Computer Science Engineering",
      college: "Sri Aurobindo Institute of Technology",
      year: "2027",
    },
  ],

  projects: [
    {
      name: "Blinkit Clone",
      description:
        "A grocery delivery web application featuring product browsing, cart management, user authentication, role-based access and payment integration.",
      technologies: "React.js, Node.js, Express.js, MongoDB",
      github: "",
      live: "",
    },
    {
      name: "HireBot - AI Interview Assistant",
      description:
        "An AI-powered interview assistant that supports interview sessions, normal chat mode and feedback generation.",
      technologies: "React.js, Node.js, Express.js, MongoDB",
      github: "",
      live: "",
    },
    {
      name: "Agentic AI Career Assistant",
      description:
        "An intelligent career and placement assistant designed to help students with career preparation, professional profiles and job-related workflows.",
      technologies: "MERN Stack, Python, AI",
      github: "",
      live: "",
    },
  ],
};

// Common Styles
const inputClass =
  "w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 placeholder:text-gray-400 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-50";

const labelClass =
  "mb-2 block text-sm font-semibold text-[#263957]";

// IMPORTANT: Field component outside Portfolio
function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}) {
  return (
    <div>
      <label className={labelClass}>{label}</label>

      <input
        type={type}
        className={inputClass}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}

// Reusable Section Title
function SectionTitle({ number, title }) {
  return (
    <div className="flex items-center gap-3">
      <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-bold text-[#087eaa]">
        {number}
      </span>

      <h2 className="text-xl font-bold text-[#172d55]">
        {title}
      </h2>
    </div>
  );
}

function Portfolio() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem("myPortfolio");

      if (saved) {
        const parsed = JSON.parse(saved);

        return {
          ...initialData,
          ...parsed,
          skills: parsed.skills ?? initialData.skills,
          education: parsed.education ?? initialData.education,
          projects: parsed.projects ?? initialData.projects,
        };
      }

      return initialData;
    } catch {
      return initialData;
    }
  });

  const [newSkill, setNewSkill] = useState("");

  const [newProject, setNewProject] = useState({
    name: "",
    description: "",
    technologies: "",
    github: "",
    live: "",
  });

  const [newEducation, setNewEducation] = useState({
    degree: "",
    college: "",
    year: "",
  });

  const [activeTab, setActiveTab] = useState("preview");

  // Save data in LocalStorage
  useEffect(() => {
    localStorage.setItem("myPortfolio", JSON.stringify(data));
  }, [data]);

  // Update Personal Details
  const updateField = (key, value) => {
    setData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  // Add Skill
  const addSkill = () => {
    const skill = newSkill.trim();

    if (!skill || data.skills.includes(skill)) return;

    updateField("skills", [...data.skills, skill]);
    setNewSkill("");
  };

  // Delete Skill
  const deleteSkill = (skill) => {
    updateField(
      "skills",
      data.skills.filter((item) => item !== skill)
    );
  };

  // Add Project
  const addProject = () => {
    if (!newProject.name.trim()) {
      alert("Please enter project name.");
      return;
    }

    updateField("projects", [
      ...data.projects,
      { ...newProject },
    ]);

    setNewProject({
      name: "",
      description: "",
      technologies: "",
      github: "",
      live: "",
    });
  };

  // Delete Project
  const deleteProject = (index) => {
    updateField(
      "projects",
      data.projects.filter((_, i) => i !== index)
    );
  };

  // Add Education
  const addEducation = () => {
    if (
      !newEducation.degree.trim() ||
      !newEducation.college.trim()
    ) {
      alert("Please enter degree and college.");
      return;
    }

    updateField("education", [
      ...data.education,
      { ...newEducation },
    ]);

    setNewEducation({
      degree: "",
      college: "",
      year: "",
    });
  };

  // Delete Education
  const deleteEducation = (index) => {
    updateField(
      "education",
      data.education.filter((_, i) => i !== index)
    );
  };

  // Download Portfolio PDF
  const handleDownload = () => {
    window.print();
  };

  // Portfolio Preview
  const preview = (
    <div
      id="portfolio-preview"
      className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm"
    >
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 px-6 py-14 text-center sm:px-10">

        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-200 opacity-40 blur-3xl" />

        <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-purple-200 opacity-40 blur-3xl" />

        <div className="relative">

          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-white text-[#087eaa] shadow-md">
            <UserRound size={45} />
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-[#087eaa] shadow-sm">
            <Sparkles size={14} />
            Welcome to my portfolio
          </span>

          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-[#172d55] sm:text-4xl">
            {data.name || "Your Name"}
          </h1>

          <h2 className="mt-3 text-lg font-bold text-[#087eaa]">
            {data.role}
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            {data.subtitle}
          </p>

          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-gray-600">
            {data.about}
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-3">

            {data.email && (
              <a
                href={`mailto:${data.email}`}
                className="flex items-center gap-2 rounded-xl bg-[#087eaa] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#066b91]"
              >
                <Mail size={17} />
                Contact Me
                <ArrowUpRight size={16} />
              </a>
            )}

            {data.github && (
              <a
                href={data.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-[#172d55] transition hover:border-blue-300 hover:bg-blue-50"
              >
                <Globe size={15} />
                GitHub
              </a>
            )}

          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-5 text-xs text-gray-500">

            <span className="flex items-center gap-1.5">
              <MapPin size={14} className="text-[#087eaa]" />
              {data.location}
            </span>

            {data.email && (
              <span className="flex items-center gap-1.5">
                <Mail size={14} className="text-[#087eaa]" />
                {data.email}
              </span>
            )}

          </div>

          <div className="mt-6 flex justify-center gap-3">

            {[
              { url: data.linkedin, Icon: Globe },
              { url: data.website, Icon: Globe },
              { url: data.github, Icon: Globe },
            ]
              .filter((item) => item.url)
              .map(({ url, Icon }) => (
                <a
                  key={url}
                  href={url}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-blue-100 bg-white p-3 text-[#087eaa] shadow-sm transition hover:-translate-y-1 hover:bg-blue-50"
                >
                  <Icon size={18} />
                </a>
              ))}

          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-6 py-10 sm:px-10">

        <SectionTitle number="01" title="About Me" />

        <div className="mt-6 rounded-2xl border border-blue-50 bg-blue-50/50 p-6">
          <p className="text-sm leading-8 text-gray-600">
            {data.about}
          </p>
        </div>

      </section>

      {/* SKILLS */}
      <section className="bg-[#f9fbff] px-6 py-10 sm:px-10">

        <SectionTitle number="02" title="Technical Skills" />

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3">

          {data.skills.map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-3 py-4 text-sm font-semibold text-[#263957] shadow-sm"
            >
              <Code2 size={17} className="shrink-0 text-[#087eaa]" />
              {skill}
            </div>
          ))}

        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-6 py-10 sm:px-10">

        <SectionTitle number="03" title="Featured Projects" />

        <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">

          {data.projects.map((project, index) => (
            <article
              key={index}
              className="group rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
            >

              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-[#087eaa]">
                <BriefcaseBusiness size={22} />
              </div>

              <h3 className="text-lg font-bold text-[#172d55]">
                {project.name}
              </h3>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                {project.description}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">

                {(project.technologies || "")
                  .split(",")
                  .filter(Boolean)
                  .map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-blue-50 px-2.5 py-1.5 text-xs font-medium text-[#087eaa]"
                    >
                      {tech.trim()}
                    </span>
                  ))}

              </div>

              <div className="mt-6 flex flex-wrap gap-4 border-t border-gray-100 pt-4">

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#172d55] hover:text-[#087eaa]"
                  >
                    <Globe size={15} />
                    Source Code
                    <ExternalLink size={12} />
                  </a>
                )}

                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1.5 text-xs font-semibold text-[#087eaa]"
                  >
                    <Globe size={15} />
                    Live Demo
                    <ExternalLink size={12} />
                  </a>
                )}

              </div>
            </article>
          ))}

        </div>
      </section>

      {/* EDUCATION */}
      <section className="bg-[#f9fbff] px-6 py-10 sm:px-10">

        <SectionTitle number="04" title="Education" />

        <div className="mt-7 space-y-4">

          {data.education.map((edu, index) => (
            <div
              key={index}
              className="flex gap-4 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
            >

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-[#087eaa]">
                <GraduationCap size={24} />
              </div>

              <div>
                <h3 className="font-bold text-[#172d55]">
                  {edu.degree}
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  {edu.college}
                </p>

                <span className="mt-2 inline-block rounded-md bg-blue-50 px-3 py-1 text-xs font-semibold text-[#087eaa]">
                  {edu.year}
                </span>
              </div>

            </div>
          ))}

        </div>
      </section>

      {/* CONTACT */}
      <section className="px-6 py-12 text-center sm:px-10">

        <div className="mx-auto max-w-xl rounded-3xl border border-blue-100 bg-gradient-to-br from-blue-50 to-purple-50 p-8">

          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-[#087eaa] shadow-sm">
            <Send size={25} />
          </div>

          <h2 className="mt-5 text-2xl font-bold text-[#172d55]">
            Let's Work Together
          </h2>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            Have an opportunity or interesting project? I'd love to connect and discuss it.
          </p>

          {data.email && (
            <a
              href={`mailto:${data.email}`}
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#087eaa] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#066b91]"
            >
              <Mail size={17} />
              Get In Touch
            </a>
          )}

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-gray-100 bg-white px-6 py-6 text-center">
        <p className="text-xs text-gray-400">
          © {new Date().getFullYear()} {data.name}. Built with passion.
        </p>
      </footer>

    </div>
  );

  return (
    <div className="min-h-screen bg-[#f4f7fb] p-4 sm:p-6 lg:p-8">

      {/* HEADER */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

        <div>
          <div className="mb-2 flex items-center gap-2 text-[#087eaa]">
            <Sparkles size={19} />
            <span className="text-xs font-bold uppercase tracking-wider">
              Portfolio Studio
            </span>
          </div>

          <h1 className="text-2xl font-bold text-[#172d55] sm:text-3xl">
            My Portfolio
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Build and customize your professional portfolio.
          </p>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#087eaa] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#066b91]"
        >
          <Download size={18} />
          Download PDF
        </button>

      </div>

      {/* TABS */}
      <div className="mb-6 flex w-fit gap-2 rounded-xl border border-gray-200 bg-white p-1.5 print:hidden">

        <button
          type="button"
          onClick={() => setActiveTab("preview")}
          className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
            activeTab === "preview"
              ? "bg-blue-50 text-[#087eaa]"
              : "text-gray-500 hover:bg-gray-50"
          }`}
        >
          <Eye size={17} />
          Preview
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("edit")}
          className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
            activeTab === "edit"
              ? "bg-blue-50 text-[#087eaa]"
              : "text-gray-500 hover:bg-gray-50"
          }`}
        >
          <Pencil size={17} />
          Edit Details
        </button>

      </div>

      {/* PREVIEW TAB */}
      {activeTab === "preview" ? (

        <div className="mx-auto max-w-5xl">

          {preview}

          <button
            type="button"
            onClick={() => setActiveTab("edit")}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white py-3 font-semibold text-[#087eaa] hover:bg-blue-50 print:hidden"
          >
            <Pencil size={17} />
            Edit My Portfolio
          </button>

        </div>

      ) : (

        /* EDIT TAB */
        <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] print:hidden">

          {/* EDITOR */}
          <div className="space-y-6">

            {/* PERSONAL DETAILS */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

              <h2 className="mb-6 flex items-center gap-2 font-bold text-[#172d55]">
                <UserRound className="text-[#087eaa]" />
                Personal Details
              </h2>

              <div className="space-y-4">

                <Field
                  label="Full Name"
                  value={data.name}
                  onChange={(v) => updateField("name", v)}
                  placeholder="Your name"
                />

                <Field
                  label="Professional Title"
                  value={data.role}
                  onChange={(v) => updateField("role", v)}
                  placeholder="Software Developer"
                />

                <Field
                  label="Subtitle"
                  value={data.subtitle}
                  onChange={(v) => updateField("subtitle", v)}
                  placeholder="MERN Stack Developer"
                />

                <Field
                  label="Email"
                  value={data.email}
                  onChange={(v) => updateField("email", v)}
                  placeholder="Email address"
                  type="email"
                />

                <Field
                  label="Phone"
                  value={data.phone}
                  onChange={(v) => updateField("phone", v)}
                  placeholder="Phone number"
                />

                <Field
                  label="Location"
                  value={data.location}
                  onChange={(v) => updateField("location", v)}
                  placeholder="City, State"
                />

                <div>
                  <label className={labelClass}>
                    About Me
                  </label>

                  <textarea
                    rows={5}
                    className={inputClass + " resize-none"}
                    value={data.about}
                    onChange={(e) => updateField("about", e.target.value)}
                  />
                </div>

              </div>
            </section>

            {/* SOCIAL LINKS */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

              <h2 className="mb-5 flex items-center gap-2 font-bold text-[#172d55]">
                <Globe className="text-[#087eaa]" />
                Social Links
              </h2>

              <div className="space-y-4">

                <Field
                  label="GitHub"
                  value={data.github}
                  onChange={(v) => updateField("github", v)}
                  placeholder="GitHub URL"
                />

                <Field
                  label="LinkedIn"
                  value={data.linkedin}
                  onChange={(v) => updateField("linkedin", v)}
                  placeholder="LinkedIn URL"
                />

                <Field
                  label="Personal Website"
                  value={data.website}
                  onChange={(v) => updateField("website", v)}
                  placeholder="Website URL"
                />

              </div>
            </section>

            {/* TECHNICAL SKILLS */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

              <h2 className="mb-5 flex items-center gap-2 font-bold text-[#172d55]">
                <Code2 className="text-[#087eaa]" />
                Technical Skills
              </h2>

              <div className="flex gap-2">

                <input
                  className={inputClass}
                  placeholder="Enter skill"
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      addSkill();
                    }
                  }}
                />

                <button
                  type="button"
                  onClick={addSkill}
                  className="rounded-xl bg-[#087eaa] px-4 text-white"
                >
                  <Plus />
                </button>

              </div>

              <div className="mt-5 flex flex-wrap gap-2">

                {data.skills.map((skill) => (
                  <span
                    key={skill}
                    className="flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-sm text-[#087eaa]"
                  >
                    {skill}

                    <button
                      type="button"
                      onClick={() => deleteSkill(skill)}
                      className="text-red-400"
                    >
                      ×
                    </button>

                  </span>
                ))}

              </div>
            </section>

            {/* EDUCATION */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

              <h2 className="mb-5 flex items-center gap-2 font-bold text-[#172d55]">
                <GraduationCap className="text-[#087eaa]" />
                Education
              </h2>

              {data.education.map((edu, index) => (
                <div
                  key={index}
                  className="mb-3 flex justify-between gap-3 rounded-xl border border-gray-100 p-3"
                >

                  <div>
                    <p className="text-sm font-bold text-[#172d55]">
                      {edu.degree}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {edu.college} · {edu.year}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteEducation(index)}
                    className="text-red-400"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>
              ))}

              <div className="mt-4 space-y-3">

                <input
                  className={inputClass}
                  placeholder="Degree"
                  value={newEducation.degree}
                  onChange={(e) =>
                    setNewEducation((prev) => ({
                      ...prev,
                      degree: e.target.value,
                    }))
                  }
                />

                <input
                  className={inputClass}
                  placeholder="College"
                  value={newEducation.college}
                  onChange={(e) =>
                    setNewEducation((prev) => ({
                      ...prev,
                      college: e.target.value,
                    }))
                  }
                />

                <input
                  className={inputClass}
                  placeholder="Year"
                  value={newEducation.year}
                  onChange={(e) =>
                    setNewEducation((prev) => ({
                      ...prev,
                      year: e.target.value,
                    }))
                  }
                />

                <button
                  type="button"
                  onClick={addEducation}
                  className="w-full rounded-xl border border-dashed border-blue-300 py-3 text-sm font-semibold text-[#087eaa] hover:bg-blue-50"
                >
                  <Plus size={16} className="mr-2 inline" />
                  Add Education
                </button>

              </div>
            </section>

            {/* PROJECTS */}
            <section className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">

              <h2 className="mb-5 flex items-center gap-2 font-bold text-[#172d55]">
                <BriefcaseBusiness className="text-[#087eaa]" />
                Projects
              </h2>

              {data.projects.map((project, index) => (
                <div
                  key={index}
                  className="mb-3 flex items-start justify-between gap-3 rounded-xl border border-gray-100 p-4"
                >

                  <div>
                    <p className="font-bold text-[#172d55]">
                      {project.name}
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      {project.technologies}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => deleteProject(index)}
                    className="text-red-400"
                  >
                    <Trash2 size={17} />
                  </button>

                </div>
              ))}

              <div className="mt-5 space-y-3">

                <input
                  className={inputClass}
                  placeholder="Project Name"
                  value={newProject.name}
                  onChange={(e) =>
                    setNewProject((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                />

                <textarea
                  className={inputClass + " resize-none"}
                  rows={3}
                  placeholder="Project Description"
                  value={newProject.description}
                  onChange={(e) =>
                    setNewProject((prev) => ({
                      ...prev,
                      description: e.target.value,
                    }))
                  }
                />

                <input
                  className={inputClass}
                  placeholder="Technologies Used"
                  value={newProject.technologies}
                  onChange={(e) =>
                    setNewProject((prev) => ({
                      ...prev,
                      technologies: e.target.value,
                    }))
                  }
                />

                <input
                  className={inputClass}
                  placeholder="GitHub URL"
                  value={newProject.github}
                  onChange={(e) =>
                    setNewProject((prev) => ({
                      ...prev,
                      github: e.target.value,
                    }))
                  }
                />

                <input
                  className={inputClass}
                  placeholder="Live Demo URL"
                  value={newProject.live}
                  onChange={(e) =>
                    setNewProject((prev) => ({
                      ...prev,
                      live: e.target.value,
                    }))
                  }
                />

                <button
                  type="button"
                  onClick={addProject}
                  className="w-full rounded-xl border border-dashed border-blue-300 py-3 text-sm font-semibold text-[#087eaa] hover:bg-blue-50"
                >
                  <Plus size={16} className="mr-2 inline" />
                  Add Project
                </button>

              </div>
            </section>

            {/* SAVE BUTTON */}
            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className="w-full rounded-xl bg-[#087eaa] py-3.5 font-semibold text-white shadow-sm hover:bg-[#066b91]"
            >
              <Eye size={18} className="mr-2 inline" />
              Save & View Portfolio
            </button>

          </div>

          {/* LIVE PREVIEW */}
          <div className="xl:sticky xl:top-6">

            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#087eaa]">
              <Eye size={17} />
              Live Preview
            </div>

            {preview}

          </div>

        </div>
      )}

      {/* PRINT STYLES */}
      <style>{`
        @media print {
          @page {
            size: auto;
            margin: 10mm;
          }

          body * {
            visibility: hidden;
          }

          #portfolio-preview,
          #portfolio-preview * {
            visibility: visible;
          }

          #portfolio-preview {
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            border: none;
            box-shadow: none;
          }
        }
      `}</style>

    </div>
  );
}

export default Portfolio;
