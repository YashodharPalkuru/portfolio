import {
  Container, Grid, Col, Stack, Text, Link, Button, Badge, Card, Divider, Tooltip, Icon, Timeline,
} from '@studio/monodot-react';
import { Shell, useHref } from './Shell.jsx';
import {
  person, links, platform, sow, shift, side, skills, experience, awards, education,
} from './content.js';

const REVIEW = import.meta.env.VITE_REVIEW !== '0';

function Verify({ note }) {
  if (!REVIEW || !note) return null;
  return (
    <Tooltip content={note}>
      <span className="pf-verify" tabIndex={0} aria-label={`Needs confirmation: ${note}`}>
        <Badge variant="outline">Verify</Badge>
      </span>
    </Tooltip>
  );
}

function Section({ id, title, intro, children }) {
  return (
    <section id={id} className="pf-section" aria-labelledby={`${id}-h`}>
      <Container>
        <Stack gap={3} className="pf-section-head">
          <Text variant="headline-m" as="h2" id={`${id}-h`}>{title}</Text>
          {intro && <Text tone="secondary" className="pf-prose">{intro}</Text>}
        </Stack>
        {children}
      </Container>
    </section>
  );
}

function SideProject({ p }) {
  const href = useHref();
  return (
    <article className="pf-project" aria-labelledby={`p-${p.id}`}>
      <Stack gap={4} className="pf-project-in">
        <Text variant="title" as="h3" id={`p-${p.id}`}>{p.title}</Text>
        <Text className="pf-prose">{p.lede}</Text>
        <ul className="pf-points">{p.points.map((x) => <li key={x}>{x}</li>)}</ul>
        {p.cta && <div><Link href={href(p.cta.path)} external={false}>{p.cta.label}</Link></div>}
      </Stack>
    </article>
  );
}

function PostList({ posts }) {
  const href = useHref();
  return (
    <ul className="pf-posts">
      {posts.map((p) => (
        <li key={p.slug}>
          <a className="pf-post-a" href={href(`blog/${p.slug}/`)}>
            <Text variant="caption" tone="secondary" as="span">{p.dateText}{p.youtube ? ' · video' : ''}</Text>
            <Text variant="heading" as="span" className="pf-post-t">{p.title}</Text>
            <Text variant="body-s" tone="secondary" as="span">{p.description}</Text>
          </a>
        </li>
      ))}
    </ul>
  );
}
export { PostList };

export default function App({ posts = [] }) {
  const href = useHref();
  const [monodot, video] = side;
  return (
    <Shell>
        <section id="top" className="pf-hero" aria-labelledby="hero-h">
          <Container>
            <Grid className="pf-hero-grid">
              <Col span={4} sm={8} md={person.photo ? 8 : 10}>
                <Stack gap={5}>
                  <Text variant="headline-l" as="h1" id="hero-h" className="pf-h1">
                    <span className="pf-name">{person.name}<span className="md-visually-hidden">: </span></span>
                    {person.headline}
                  </Text>
                  <p className="pf-lede">{person.intro}</p>
                  <Stack direction="row" gap={3} wrap>
                    <Button variant="primary" href={links[0].href} icon="brand-linkedin">LinkedIn</Button>
                    <Button href={links[1].href} icon="brand-github">GitHub</Button>
                  </Stack>
                </Stack>
              </Col>
              {person.photo && (
                <Col span={4} sm={8} md={4}>
                  <img className="pf-photo" src={href(person.photo)} alt={person.name} width="800" height="800" />
                </Col>
              )}
            </Grid>
          </Container>
        </section>

        <Section id="impact" title={platform.title} intro={platform.lede}>
          <ul className="pf-points">{platform.points.map((x) => <li key={x}>{x}</li>)}</ul>
        </Section>

        <Section id="case" title={sow.title}>
          <Stack gap={4}>{sow.body.map((x) => <Text key={x} className="pf-prose">{x}</Text>)}</Stack>
        </Section>

        <Section id="teams" title={shift.title} intro={shift.lede}>
          <ul className="pf-points">{shift.practices.map((x) => <li key={x}>{x}</li>)}</ul>
        </Section>

        <Section id="built" title="Side projects">
          <Stack gap={7}>
            <SideProject p={monodot} />
            <Divider />
            <SideProject p={video} />
          </Stack>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="pf-skills">
            {skills.map((s) => (
              <div key={s.group}>
                <dt>{s.group}</dt>
                <dd>{s.items}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="experience" title="Experience">
          <Grid className="pf-exp">
            <Col span={4} sm={8} md={7}>
              <Timeline
                label="Work history"
                className="pf-timeline"
                items={experience.map((e, i) => ({
                  id: e.company,
                  current: i === 0,
                  meta: e.period,
                  title: e.role,
                  subtitle: e.company,
                  content: <Text variant="body-s" tone="secondary" className="pf-prose">{e.note}</Text>,
                }))}
              />
            </Col>
            <Col span={4} sm={8} md={5}>
              <Stack gap={4}>
                <Card label="Awards">
                  <Stack gap={3}>
                    {awards.map((a) => (
                      <div key={a.title}>
                        <Text variant="heading" as="p">{a.title}</Text>
                        <Text variant="body-s" tone="secondary">{a.body}</Text>
                      </div>
                    ))}
                  </Stack>
                </Card>
                <Card label="Education">
                  <Text variant="heading" as="p">{education.degree}</Text>
                  <Text variant="body-s" tone="secondary">{education.school}, {education.period}</Text>
                </Card>
              </Stack>
            </Col>
          </Grid>
        </Section>

        {posts.length > 0 && (
          <Section id="writing" title="Writing">
            <Stack gap={4}><PostList posts={posts.slice(0, 3)} /><Link href={href('blog/')} external={false}>All posts</Link></Stack>
          </Section>
        )}

        <Section id="contact" title="Contact">
          <Grid>
            <Col span={4} sm={8} md={6}>
              <Text className="pf-prose">The fastest way to reach me is a LinkedIn message.</Text>
            </Col>
            <Col span={4} sm={8} md={6}>
              <ul className="pf-links">
                {links.map((l) => (
                  <li key={l.id}>
                    <Stack direction="row" gap={2} align="center">
                      <Icon name={`brand-${l.id}`} size="sm" className="pf-link-icon" />
                      <Text variant="label" tone="secondary" as="span">{l.label}</Text>
                    </Stack>
                    <Link href={l.href}>{l.handle}</Link>
                  </li>
                ))}
              </ul>
            </Col>
          </Grid>
        </Section>
    </Shell>
  );
}
