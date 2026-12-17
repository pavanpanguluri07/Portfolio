import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Section from '../components/Section'
import Footer from '../components/Footer'
import { basics } from '../data'

// No articles are published yet. Import new .mdx posts from /posts and render them here by slug.
export default function Post() {
  return (
    <div>
      <Navbar />
      <Section id="post" title="Article coming soon" subtitle="This article has not been published yet.">
        <Link to="/blog" className="link">← Back to Engineering Insights</Link>
      </Section>
      <Footer name={basics.name} />
    </div>
  )
}
