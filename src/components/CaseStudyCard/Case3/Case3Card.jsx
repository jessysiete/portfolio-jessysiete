import '../CaseStudyCard.css';
import { Link } from 'react-router-dom';
import pantonePendant from '../../../../public/assets/images/project-images/pantone-pendant/pantone-pendant.png';

export default function Case3Card() {

  return ( 
    <main className="Case-Card">
      <div className="card-title">
        <Link to="/projects/case3">
        <h5 className="title">The Single Source of Truth</h5>
      </Link>
      </div>
      <div className="card-image">
      <Link to="/projects/case3">
        <h4 className="case-focus">Focus: Documentation & Knowledge Management</h4>
      {/* <img className="image-pantone" src={pantonePendant} alt="Pantone Swatch Necklace Pendant in 14k Gold" /> */}
      </Link>
      </div>
      </main>
  );
}

// import '../ProjectCard.css';
// import { Link } from 'react-router-dom';
// import SimonImage from '../../../../public/assets/images/project-images/simon/image-simon.png';

// export default function SimonCard() {

//   return ( 
//     <div className="Project-Card">
//       <div className="card-title">
//         <Link to="/projects/virtual-simon">
//         <h2 className="title">Virtual Simon</h2>
//       </Link>
//       </div>
//       <div className="card-image">
//       <Link to="/projects/virtual-simon">
//       <img className="image-simon" src={SimonImage} alt="Digital version of the Simon Game, a circular console with colored buttons" />
//       </Link>
//       </div>
//       </div>
//   );
// }