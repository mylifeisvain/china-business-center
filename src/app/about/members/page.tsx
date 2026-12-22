import type { Metadata } from "next";
import { AboutHero } from "@/components/about-hero";
import { LEADERSHIP } from "@/lib/leadership";
import { listMembers } from "@/lib/repositories/members";

export const metadata: Metadata = { title: "구성원" };

export default async function AboutMembersPage() {
  const staff = (await listMembers()).filter((member) => member.roleGroup === "staff");
  const leaders = LEADERSHIP.map((leader) => {
    const member = staff.find((item) => item.name === leader.name);
    return member ? { ...leader, member } : null;
  }).filter((item) => item !== null);

  return (
    <div className="ch-home about-page">
      <AboutHero title="구성원" current="/about/members" />

      <section id="content" className="about-members-band">
        <div className="container-cbc">
          <h2 className="ch-en">Leadership</h2>
          <p className="ch-ko">센터를 이끄는 운영진</p>
          <div className="about-leader-grid">
            {leaders.map(({ name, role, member }) => (
              <article key={name} className="ch-guide-card about-member-card">
                <span className="ch-guide-tag">{role}</span>
                <h3>{name}</h3>
                <p>{member.title}</p>
                <p>{member.bio}</p>
                {member.career ? <p>{member.career}</p> : null}
                <em>{member.fields}</em>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
