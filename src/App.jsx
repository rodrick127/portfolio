const Box = ({ title, className = 'bg-white', children }) => (
  <section className={`rounded-2xl p-6 ${className}`}>
    {title && <h2 className="mb-3 text-xl font-bold">{title}</h2>}
    {children}
  </section>
);
const Link = ({ href, children }) => (
  <a href={href} className="inline-block rounded-full border border-current px-4 py-2 font-semibold hover:bg-blue hover:text-white">{children}</a>
);
const skills = ['Java', 'JavaScript', 'React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'SQLite', 'Git', 'GitHub', 'Figma', 'VS Code'];

export default function App() {
  return (
    <main className="mx-auto grid max-w-6xl gap-4 p-4 md:grid-cols-6">
      <Box className="bg-navy text-white md:col-span-4 md:p-10">
        <h1 className="text-5xl font-black tracking-tight md:text-7xl">Rodrick Brown</h1>
        <p className="mt-4 max-w-xl text-lg text-sky">Final-year Computer Science student looking for an entry-level web or software developer role. I build web apps with React.js, JavaScript, Tailwind CSS and SQLite.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="mailto:rodrickbrown72@gmail.com">Email me</Link>
          <Link href="https://github.com/rodrick127">GitHub</Link>
          <Link href="https://www.linkedin.com/in/rodrick-brown-2b035329a/">LinkedIn</Link>
        </div>
      </Box>
      <img src="/rodrick.jpg" alt="Rodrick Brown standing with arms crossed under festive lights" className="h-full max-h-[28rem] w-full rounded-2xl bg-white object-cover object-top md:col-span-2" />

      <Box title="StrideON" className="bg-blue text-white md:col-span-3">
        <p>A team prototype for athlete fitness assessment, with test selection, leaderboard and profile screens. Login is simulated.</p>
        <p className="my-4 text-sm font-semibold">React Native, Expo, TypeScript</p>
        <div className="flex flex-wrap gap-3">
          <Link href="https://strideon-three.vercel.app">Open the demo</Link>
          <Link href="https://github.com/rodrick127/StrideON">View the code</Link>
        </div>
      </Box>
      <Box title="SwasthyaSetu" className="bg-sky md:col-span-3">
        <p>A rural healthcare app connecting patients, ASHA workers and doctors, with patient records in SQLite and referral workflows.</p>
        <p className="my-4 text-sm font-semibold">React.js, SQLite, JavaScript, Tailwind CSS</p>
        <p>Won the Best Innovative Solution Award at Parentathon, a college hackathon.</p>
      </Box>

      <Box title="Experience" className="bg-white md:col-span-4">
        <h3 className="font-semibold">Web Development Intern, Vault of Codes</h3>
        <p className="text-slate-600">Oct to Nov 2025. Completed HTML, CSS and JavaScript tasks, used Git and improved pages from mentor feedback.</p>
        <h3 className="mt-4 font-semibold">Software Development Intern, Cognifyz IT Solutions</h3>
        <p className="text-slate-600">Offered Nov 2026. Selected for an internship covering coding, testing and software maintenance.</p>
      </Box>
      <Box title="Education" className="bg-white md:col-span-2">
        <p className="font-semibold">B.Tech, Computer Science, 2023 to 2027</p>
        <p className="text-slate-600">Samrat Ashok Technological Institute, Vidisha. GPA 7.69.</p>
        <p className="mt-3 text-slate-600">Data structures and algorithms, OOP, DBMS, operating systems, computer networks.</p>
      </Box>

      <Box title="Skills" className="bg-white md:col-span-3">
        <ul className="flex flex-wrap gap-2">
          {skills.map((s) => <li key={s} className="rounded-lg bg-slate-100 px-3 py-1">{s}</li>)}
        </ul>
        <p className="mt-4 text-slate-600">Currently learning SQL, Node.js and Express.js.</p>
      </Box>
      <Box title="Achievements and leadership" className="bg-white md:col-span-3">
        <ul className="space-y-2">
          <li>Smart India Hackathon participant, 2025 and 2026</li>
          <li>Presented research on SPACE (Self-Paced Academic Collaborative Ecosystem) at the 2nd National Conference on Advanced Computer Science and Information, 2026</li>
          <li>Graphic Head, E-Cell SATI</li>
          <li>Management and Choreography Head, Rudras Dance Club</li>
        </ul>
      </Box>
      <footer className="py-4 text-center text-slate-600 md:col-span-6">Based in Bhopal, Madhya Pradesh.</footer>
    </main>
  );
}
