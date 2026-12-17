import Navbar from '../components/Navbar'
import Section from '../components/Section'
import Footer from '../components/Footer'
import { basics, upcomingPosts } from '../data'

export default function Blog() {
  return (
    <div>
      <Navbar />
      <Section id="blog" title="Engineering Insights" subtitle="Research notes, technical perspectives and explorations across Artificial Intelligence, Robotics and intelligent systems.">
        <div className="grid gap-4">
          {upcomingPosts.map(title => (
            <div key={title} className="card flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div className="text-xl font-semibold">{title}</div>
              <span className="badge w-fit text-text-muted">Coming soon</span>
            </div>
          ))}
        </div>
      </Section>
      <Footer name={basics.name} />
    </div>
  )
}
