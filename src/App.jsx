import { useState, useEffect } from "react"

export default function App() {
  const [jobs, setJobs] = useState(() => {
  const savedJobs = localStorage.getItem("jobs")

  return savedJobs ? JSON.parse(savedJobs) : []
})
  const [company, setCompany] = useState("")
  const [position, setPosition] = useState("")
  const [status, setStatus] = useState("Applied")
  const [search, setSearch] = useState("")
  useEffect(() => {
  localStorage.setItem("jobs", JSON.stringify(jobs))
}, [jobs])
  const [sortAZ, setSortAZ] = useState(false)

  function addJob() {
    if (!company || !position) return

    const newJob = {
      id: Date.now(),
      company,
      position,
      status,
    }

    setJobs([...jobs, newJob])

    setCompany("")
    setPosition("")
    setStatus("Applied")
  }

  function deleteJob(id) {
    setJobs(jobs.filter((job) => job.id !== id))
  }

  const filteredJobs = jobs
    .filter((job) =>
      job.company.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) =>
      sortAZ ? a.company.localeCompare(b.company) : 0
    )

  return (
    <div className="min-h-screen flex bg-[#f3f3f3] overflow-hidden">

      {/* LEFT SIDE */}
      <div className="w-[50%] bg-black text-white flex flex-col justify-center items-center relative overflow-hidden p-5">

        <div className="absolute w-[500px] h-[500px] border border-blue-900 rounded-full opacity-40"></div>

        <img
          src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
          alt="avatar"
          className="w-[220px] h-[220px] object-cover relative z-10"
        />

        <h1 className="text-5xl font-bold mt-6 relative z-10">
          JobTrackr
        </h1>

        <p className="text-gray-300 text-center mt-4 max-w-md text-xl leading-relaxed relative z-10">
          Organize your applications, track interviews, and land your dream job.
        </p>

        <div className="bg-[#0a0a0a] border border-gray-800 rounded-[30px] p-6 mt-8 w-[75%] relative z-10">
          <p className="text-gray-400 text-lg">
            Stay organized. Stay ahead.
          </p>

          <h2 className="text-blue-500 text-2xl font-bold mt-2">
            Your future is in your hands.
          </h2>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-[50%] p-6 overflow-y-auto">

        {/* HEADER */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold">
              Track Jobs
            </h1>

            <p className="text-gray-500 text-xl mt-1">
              Add and manage your job applications
            </p>
          </div>

          <button className="bg-white shadow-lg w-16 h-16 rounded-3xl text-3xl">
            ☀️
          </button>
        </div>

        {/* FORM */}
        <div className="bg-white rounded-[35px] shadow-lg p-8 mt-8">

          <div className="flex gap-4">
            <input
              type="text"
              placeholder="Company Name"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="border border-gray-300 p-5 rounded-3xl w-1/2 text-xl outline-none"
            />

            <input
              type="text"
              placeholder="Position Title"
              value={position}
              onChange={(e) => setPosition(e.target.value)}
              className="border border-gray-300 p-5 rounded-3xl w-1/2 text-xl outline-none"
            />
          </div>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="border border-gray-300 p-5 rounded-3xl w-full text-xl mt-4 outline-none"
          >
            <option>Applied</option>
            <option>Interview</option>
            <option>Rejected</option>
          </select>

          <button
            onClick={addJob}
            className="w-full mt-6 bg-gradient-to-r from-blue-600 to-purple-600 text-white py-5 rounded-3xl text-2xl font-bold hover:scale-[1.01] duration-300"
          >
            + Add Job
          </button>
        </div>

        {/* SEARCH + SORT */}
        <div className="flex gap-4 mt-8">

          <input
            type="text"
            placeholder="Search Company..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-white shadow-md rounded-3xl p-5 w-full text-xl outline-none"
          />

          <button
            onClick={() => setSortAZ(!sortAZ)}
            className="bg-white shadow-md rounded-3xl px-8 text-xl font-bold"
          >
            Sort A-Z
          </button>
        </div>

        {/* JOB LIST */}
        <div className="mt-8 space-y-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-[35px] p-6 shadow-md flex justify-between items-center"
            >

              <div className="flex gap-4 items-center">

                <img
                  src={`https://www.google.com/s2/favicons?domain=${job.company}.com&sz=128`}
                  alt="logo"
                  className="w-14 h-14 rounded-2xl"
                />

                <div>
                  <h2 className="text-3xl font-bold">
                    {job.company}
                  </h2>

                  <p className="text-gray-500 text-xl mt-1">
                    {job.position}
                  </p>

                  <span
                    className={`inline-block mt-4 px-5 py-2 rounded-2xl text-white text-sm font-bold ${
                      job.status === "Applied"
                        ? "bg-blue-500"
                        : job.status === "Interview"
                        ? "bg-yellow-500"
                        : "bg-red-500"
                    }`}
                  >
                    {job.status}
                  </span>
                </div>
              </div>

              <button
                onClick={() => deleteJob(job.id)}
                className="bg-red-100 text-red-500 px-6 py-3 rounded-2xl text-lg font-bold"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}