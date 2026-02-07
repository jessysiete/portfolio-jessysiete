import '../CaseStudyCard.css';
import { Link } from 'react-router-dom';
import pantonePendant from '../../../../public/assets/images/project-images/pantone-pendant/pantone-pendant.png';

export default function Case2Card() {

  return ( 
    <main className="Case-Card">
      <div className="card-title">
        <Link to="/projects/case2">
        <h5 className="title">Bridging the Global Marketing Gap</h5>
      </Link>
      </div>
      <div className="card-image">
      <Link to="/projects/case2">
        <h4 className="case-focus">Focus: Product Management & Requirements</h4>
      {/* <img className="image-pantone" src={pantonePendant} alt="Pantone Swatch Necklace Pendant in 14k Gold" /> */}
      </Link>
      </div>
      </main>
  );
}