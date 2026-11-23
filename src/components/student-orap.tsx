import { motion, useReducedMotion } from "framer-motion";

const students = [
  { name: "Ira Menon", campus: "Manipal Academy of Higher Education", hair: "M17 55V32Q16 8 40 8Q66 7 65 36L67 62L54 56V32Q43 33 31 21L25 36V58Z", glasses: false },
  { name: "Kabir Shah", campus: "BITS Pilani", hair: "M20 37Q12 25 23 19Q19 10 33 12Q39 4 48 12Q68 9 61 34L55 29L53 23Q38 30 26 25L24 38Z", glasses: true },
  { name: "Ananya Das", campus: "IIT Bombay", hair: "M17 45Q10 37 16 27Q9 13 22 10Q31 0 43 9Q65 5 63 23Q71 37 61 44L54 31Q43 27 38 19Q33 29 24 31L23 46Z", glasses: false },
];

function Portrait({ student }: { student: typeof students[number] }) {
  return <svg className="orap-portrait" viewBox="0 0 80 88" aria-hidden="true">
    <rect width="80" height="88" fill="var(--surface-3)" />
    <circle cx="40" cy="37" r="30" fill="var(--surface-2)" />
    <path d="M4 88Q7 63 33 59V49H47V59Q73 64 77 88" fill="var(--text-secondary)" />
    <ellipse cx="40" cy="35" rx="17" ry="22" fill="var(--text-secondary)" />
    <path d={student.hair} fill="var(--bg)" />
    <g fill="var(--bg)"><circle cx="34" cy="35" r="1.3"/><circle cx="47" cy="35" r="1.3"/></g>
    <g fill="none" stroke="var(--surface-2)" strokeLinecap="round"><path d="M40 36l-1 7h3m-7 4q5 4 11-1"/>
    {student.glasses && <path d="M26 32h12v7q-8 5-12-2zm16 0h12v5q-5 7-12 2zm-4 2h4"/>}</g>
    <path d="M4 88Q7 66 30 60Q40 76 51 60Q73 66 77 88" fill="var(--accent-glow)" />
  </svg>;
}

export function StudentOrap() {
  const reduced = useReducedMotion();
  return <section className="section" aria-labelledby="orap-title">
    <p className="eyebrow">Student ORAP</p><h2 id="orap-title">Campus ID collection.</h2>
    <p>Illustrated sample IDs featuring fictional students at Indian institutions.</p>
    <ul className="orap-collection">{students.map((student, index) =>
      <motion.li key={student.name} className="orap-id" initial={false}
        whileHover={reduced ? undefined : { y: -4, rotate: index === 1 ? 1 : -1 }}>
        <span className="orap-slot" aria-hidden="true" />
        <div className="orap-identity"><Portrait student={student}/><div>
          <span className="eyebrow">Student ID</span><h3>{student.name}</h3>
        </div></div>
        <p>{student.campus}</p>
      </motion.li>)}</ul>
  </section>;
}
