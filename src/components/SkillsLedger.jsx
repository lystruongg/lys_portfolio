export default function SkillsLedger({ edition }) {
  const { skillsSection } = edition;

  return (
    <section className="broadsheet-section" id="technical-ledger" aria-labelledby="ledger-heading">
      <div className="section-header">
        <div className="section-header-left">
          <span className="section-kicker">{skillsSection.kicker}</span>
          <h2 className="section-title" id="ledger-heading">
            {skillsSection.title}
          </h2>
        </div>
        <span className="section-folio">{skillsSection.folio}</span>
      </div>

      <div className="ledger-grid">
        {skillsSection.groups.map((group) => (
          <div className="ledger-group" key={group.code}>
            <div className="ledger-group-header">
              <h3 className="ledger-group-title">{group.title}</h3>
              <span className="ledger-group-code">{group.code}</span>
            </div>

            <table className="ledger-table">
              <thead>
                <tr>
                  <th>{skillsSection.colTech}</th>
                  <th>{skillsSection.colNotes}</th>
                  <th style={{ textAlign: 'right' }}>{skillsSection.colLevel}</th>
                </tr>
              </thead>
              <tbody>
                {group.skills.map((skill) => (
                  <tr key={skill.name}>
                    <td className="skill-name">{skill.name}</td>
                    <td className="skill-note">{skill.note}</td>
                    <td style={{ textAlign: 'right' }}>
                      <span
                        className="pips"
                        role="img"
                        aria-label={`${skill.level} out of 5`}
                        title={`${skill.level}/5`}
                      >
                        {[1, 2, 3, 4, 5].map((pip) => (
                          <span
                            key={pip}
                            className={`pip${pip <= skill.level ? ' is-filled' : ''}`}
                          />
                        ))}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </section>
  );
}
