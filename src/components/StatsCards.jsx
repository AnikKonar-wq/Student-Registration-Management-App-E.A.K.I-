export default function StatsCards({ students }) {
  const total = students.length;
  const activeCount = students.filter((s) => s.status === 'Active').length;
  const departmentsCount = new Set(students.map((s) => s.department)).size;

  const cgpaValues = students
    .map((s) => parseFloat(s.cgpa))
    .filter((value) => !Number.isNaN(value));

  const averageCgpa =
    cgpaValues.length > 0
      ? (cgpaValues.reduce((sum, v) => sum + v, 0) / cgpaValues.length).toFixed(2)
      : '—';

  const stats = [
    { label: 'Total Students', value: total, tone: 'indigo' },
    { label: 'Active Status', value: activeCount, tone: 'emerald' },
    { label: 'Departments', value: departmentsCount, tone: 'amber' },
    { label: 'Average CGPA', value: averageCgpa, tone: 'sky' },
  ];

  return (
    <section className="stats-grid" aria-label="Student summary statistics">
      {stats.map((item) => (
        <article key={item.label} className={`stat-card stat-${item.tone}`}>
          <p className="stat-label">{item.label}</p>
          <p className="stat-value">{item.value}</p>
        </article>
      ))}
    </section>
  );
}
