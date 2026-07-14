import { useEffect, useMemo, useState } from 'react';
import ProfileCard from './ProfileCard';

const skills = [
  { id: 1, name: 'React' },
  { id: 2, name: 'JavaScript' },
  { id: 3, name: 'CSS' },
  { id: 4, name: 'UI Design' },
];

function App() {
  const [appreciationCount, setAppreciationCount] = useState(0);
  const [isDetailsVisible, setIsDetailsVisible] = useState(false);
  const [currentHeadline, setCurrentHeadline] = useState('Learning React!');

  useEffect(() => {
    document.title = `Ada — ${appreciationCount} likes`;
  }, [appreciationCount]);

  const handleAppreciate = () => setAppreciationCount((count) => count + 1);
  const handleDetailsToggle = () => setIsDetailsVisible((value) => !value);
  const handleHeadlineChange = (event) => setCurrentHeadline(event.target.value);

  const skillList = useMemo(
    () => skills.map((skill) => <li key={skill.id}>{skill.name}</li>),
    [],
  );

  return (
    <div className="app-shell">
      <div className="card-container">
        <ProfileCard
          name="Avikshit Trivedi"
          about="A tiny app builder who loves code, style, and learning new React tricks."
        >
          <div className="headline-editor">
            <label htmlFor="headline-input">Headline</label>
            <input
              id="headline-input"
              type="text"
              value={currentHeadline}
              onChange={handleHeadlineChange}
              placeholder="Type your headline"
            />
          </div>

          <p className="headline-preview">{currentHeadline}</p>

          <button className="like-button" type="button" onClick={handleAppreciate}>
            Appreciate ({appreciationCount})
          </button>

          <div className="skills-section">
            <h3>Skills</h3>
            <ul>{skillList}</ul>
          </div>

          <button className="toggle-button" type="button" onClick={handleDetailsToggle}>
            {isDetailsVisible ? 'Hide details' : 'View details'}
          </button>

          {isDetailsVisible ? (
            <p className="more-text">
              Ada is exploring React state, props, JSX, and hooks to complete a mini profile card assignment.
            </p>
          ) : null}
        </ProfileCard>
      </div>
    </div>
  );
}

export default App;
